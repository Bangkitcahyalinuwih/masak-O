import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from '@react-three/rapier';
import * as THREE from 'three';

interface LanyardCardInfo {
  name: string;
  handle: string;
  nim: string;
  role: string;
  photo: string;
}

const CARD_W = 1.98;
const CARD_H = 2.96;
const CARD_R = 0.16;
const CARD_DEPTH = 0.048;
const RIBBON_SEGMENTS = 44;
const RIBBON_HALF_W = 0.145; // Slim woven strap matching the metal clamp width

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createRoundedCardShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createRoundedFaceGeometry(w: number, h: number, r: number) {
  const shape = createRoundedCardShape(w, h, r);
  const geom = new THREE.ShapeGeometry(shape, 20);
  const pos = geom.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs[i * 2] = (px + w / 2) / w;
    uvs[i * 2 + 1] = (py + h / 2) / h;
  }
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geom;
}

/** Pre-allocates a real 3D double-sided ribbon mesh that twists dynamically along a 3D curve */
function createRibbonGeometry(segments: number) {
  const vertCount = (segments + 1) * 2;
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const v = i / segments;
    uvs[i * 4 + 0] = 0;
    uvs[i * 4 + 1] = v;
    uvs[i * 4 + 2] = 1;
    uvs[i * 4 + 3] = v;

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  return geom;
}

function useCardTextures(info: LanyardCardInfo) {
  const [frontTex, setFrontTex] = useState<THREE.CanvasTexture | null>(null);
  const [backTex, setBackTex] = useState<THREE.CanvasTexture | null>(null);
  const [bandTex, setBandTex] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let disposed = false;
    const created: THREE.Texture[] = [];

    // 1. HD Crisp White Woven Lanyard Strap Texture (seamless continuation from white Test section above)
    const renderBand = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 1024;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      // Pure crisp white woven nylon base
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 256, 1024);

      // Subtle fine woven texture so twists catch soft realistic shading
      ctx.fillStyle = 'rgba(33,37,41,0.035)';
      for (let y = 0; y < 1024; y += 6) {
        ctx.fillRect(0, y, 256, 2);
      }

      // Soft edge depth shading so the white ribbon looks dimensional when twisted
      const sideGrad = ctx.createLinearGradient(0, 0, 256, 0);
      sideGrad.addColorStop(0, 'rgba(33,37,41,0.12)');
      sideGrad.addColorStop(0.1, 'rgba(255,255,255,0)');
      sideGrad.addColorStop(0.9, 'rgba(255,255,255,0)');
      sideGrad.addColorStop(1, 'rgba(33,37,41,0.12)');
      ctx.fillStyle = sideGrad;
      ctx.fillRect(0, 0, 256, 1024);

      const bt = new THREE.CanvasTexture(c);
      bt.colorSpace = THREE.SRGBColorSpace;
      bt.wrapS = THREE.ClampToEdgeWrapping;
      bt.wrapT = THREE.RepeatWrapping;
      bt.repeat.set(1, 1.2);
      bt.anisotropy = 16;
      created.push(bt);
      if (!disposed) setBandTex(bt);
    };

    renderBand();

    // 2. Front Face — ULTRA-HD Full-Bleed Photo
    const renderFront = (img?: HTMLImageElement) => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 1536;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#18181C';
      ctx.fillRect(0, 0, 1024, 1536);

      if (img) {
        const scale = Math.max(1024 / img.width, 1536 / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, (1024 - dw) / 2, (1536 - dh) * 0.32, dw, dh);
      }

      const edgeGrad = ctx.createLinearGradient(0, 0, 0, 220);
      edgeGrad.addColorStop(0, 'rgba(0,0,0,0.3)');
      edgeGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, 1024, 220);

      // Punch-hole slot cutout at top center
      ctx.fillStyle = '#101014';
      drawRoundedRect(ctx, 412, 54, 200, 34, 17);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 4;
      ctx.stroke();

      const ft = new THREE.CanvasTexture(c);
      ft.colorSpace = THREE.SRGBColorSpace;
      ft.anisotropy = 16;
      ft.minFilter = THREE.LinearMipmapLinearFilter;
      ft.magFilter = THREE.LinearFilter;
      created.push(ft);
      if (!disposed) setFrontTex(ft);
    };

    const photoImg = new Image();
    photoImg.crossOrigin = 'anonymous';
    photoImg.onload = () => renderFront(photoImg);
    photoImg.onerror = () => renderFront(undefined);
    photoImg.src = info.photo;

    // 3. Back Face — ULTRA-HD Crisp White Card with Name & NIM
    const renderBack = (logoImg?: HTMLImageElement) => {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = 1536;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      const bgGrad = ctx.createLinearGradient(0, 0, 1024, 1536);
      bgGrad.addColorStop(0, '#FFFFFF');
      bgGrad.addColorStop(1, '#ECEFF3');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1024, 1536);

      ctx.fillStyle = '#121215';
      drawRoundedRect(ctx, 412, 54, 200, 34, 17);
      ctx.fill();

      if (logoImg) {
        ctx.save();
        ctx.globalAlpha = 0.14;
        ctx.drawImage(logoImg, 312, 260, 400, 400);
        ctx.restore();
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#D9385A';
      ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("MASAK'O · UI/UX CASE STUDY", 512, 748);

      ctx.fillStyle = '#DEE2E6';
      ctx.fillRect(392, 788, 240, 4);

      ctx.fillStyle = '#18181B';
      ctx.font = '800 66px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(info.name, 512, 896);

      ctx.fillStyle = '#6C757D';
      ctx.font = '600 32px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(info.role, 512, 962);

      drawRoundedRect(ctx, 252, 1036, 520, 96, 48);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#D9385A';
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.fillStyle = '#18181B';
      ctx.font = '800 42px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`NIM · ${info.nim}`, 512, 1098);

      ctx.fillStyle = '#868E96';
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('KLIK KARTU UNTUK MELIHAT FOTO', 512, 1412);

      const bt = new THREE.CanvasTexture(c);
      bt.colorSpace = THREE.SRGBColorSpace;
      bt.anisotropy = 16;
      bt.minFilter = THREE.LinearMipmapLinearFilter;
      bt.magFilter = THREE.LinearFilter;
      created.push(bt);
      if (!disposed) setBackTex(bt);
    };

    const logo = new Image();
    logo.crossOrigin = 'anonymous';
    logo.onload = () => renderBack(logo);
    logo.onerror = () => renderBack(undefined);
    logo.src = '/images/logo/logo-o-berry.png';

    return () => {
      disposed = true;
      created.forEach((t) => t.dispose());
    };
  }, [info.name, info.nim, info.photo, info.role]);

  return { frontTex, backTex, bandTex };
}

function BandScene({
  info,
  flipped,
  anchorSide,
  onToggleFlip,
  onDraggingChange,
}: {
  info: LanyardCardInfo;
  flipped: boolean;
  anchorSide: 'left' | 'center';
  onToggleFlip: () => void;
  onDraggingChange: (dragging: boolean) => void;
}) {
  const { viewport } = useThree();
  const cardVisualRef = useRef<THREE.Group>(null);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);

  // Reusable scratch vectors (zero per-frame allocations)
  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rotQuat = useMemo(() => new THREE.Quaternion(), []);
  const rotEuler = useMemo(() => new THREE.Euler(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const pPt = useMemo(() => new THREE.Vector3(), []);
  const tVec = useMemo(() => new THREE.Vector3(), []);
  const rightVec = useMemo(() => new THREE.Vector3(), []);
  const normVec = useMemo(() => new THREE.Vector3(), []);
  const clampLocal = useMemo(() => new THREE.Vector3(), []);
  const clampWorld = useMemo(() => new THREE.Vector3(), []);

  // Exact proportional anchor (32% from left on desktop = dead-center above the bottom hint pill!)
  // Anchor sits slightly above top edge so the white strap merges seamlessly with the white Test section above
  const anchorX = anchorSide === 'left' ? -viewport.width * 0.18 : 0;
  const anchorY = viewport.height * 0.5 + 0.32;

  const { bodyGeom, faceGeom, ribbonGeom } = useMemo(() => {
    const shape = createRoundedCardShape(CARD_W, CARD_H, CARD_R);
    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: CARD_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 4,
      curveSegments: 20,
    });
    extrude.translate(0, 0, -CARD_DEPTH / 2);

    const face = createRoundedFaceGeometry(CARD_W - 0.015, CARD_H - 0.015, CARD_R - 0.008);
    const ribbon = createRibbonGeometry(RIBBON_SEGMENTS);
    return { bodyGeom: extrude, faceGeom: face, ribbonGeom: ribbon };
  }, []);

  useEffect(() => {
    return () => {
      bodyGeom.dispose();
      faceGeom.dispose();
      ribbonGeom.dispose();
    };
  }, [bodyGeom, faceGeom, ribbonGeom]);

  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );

  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const flipAngleRef = useRef(0);

  const { frontTex, backTex, bandTex } = useCardTextures(info);

  // Short, crisp strap drop matching the exact layout proportion beside Creator bio
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.42]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.42]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.42]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, CARD_H / 2 + 0.16, 0]]);

  useEffect(() => {
    onDraggingChange(Boolean(dragged));
  }, [dragged, onDraggingChange]);

  useEffect(() => {
    if (fixed.current) {
      fixed.current.setTranslation({ x: anchorX, y: anchorY, z: 0 }, true);
      [j1, j2, j3, card].forEach((r) => r.current?.wakeUp());
    }
  }, [anchorX, anchorY]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'pointer';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  useEffect(() => {
    if (card.current) {
      card.current.wakeUp();
      card.current.applyTorqueImpulse({ x: 0, y: flipped ? 0.14 : -0.14, z: 0 }, true);
    }
  }, [flipped]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());

      // Free across full horizontal Creator width, cleanly clamped above the Footer line!
      const minY = -viewport.height * 0.5 + CARD_H * 0.56;
      const maxY = viewport.height * 0.5 + 0.2;
      const clampedY = Math.max(minY, Math.min(maxY, vec.y - dragged.y));

      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: clampedY,
        z: vec.z - dragged.z,
      });
    }

    // Smooth spring-like 180° flip animation
    const targetFlip = flipped ? Math.PI : 0;
    const step = Math.min(1, delta * 8.5);
    flipAngleRef.current += (targetFlip - flipAngleRef.current) * step;
    if (cardVisualRef.current) {
      cardVisualRef.current.rotation.y = flipAngleRef.current;
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      // Compute exact world position of the top of the card's metal clamp so ribbon attaches seamlessly
      const cardPos = card.current.translation();
      const cardRot = card.current.rotation();
      rotQuat.set(cardRot.x, cardRot.y, cardRot.z, cardRot.w);
      rotEuler.setFromQuaternion(rotQuat, 'YXZ');

      clampLocal.set(0, CARD_H / 2 + 0.22, 0).applyQuaternion(rotQuat);
      clampWorld.set(cardPos.x + clampLocal.x, cardPos.y + clampLocal.y, cardPos.z + clampLocal.z);

      // Curve runs from TOP anchor (t = 0) down to the card's metal clamp (t = 1)
      curve.points[0].copy(fixed.current.translation());
      curve.points[1].copy(j1.current.translation());
      curve.points[2].copy(j2.current.translation());
      curve.points[3].copy(clampWorld);

      // Total ribbon twist = flip rotation + live physical yaw of the swinging card!
      const totalTwist = flipAngleRef.current + rotEuler.y;

      const posAttr = ribbonGeom.attributes.position as THREE.BufferAttribute;
      const normAttr = ribbonGeom.attributes.normal as THREE.BufferAttribute;

      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const u = i / RIBBON_SEGMENTS;
        curve.getPoint(u, pPt);
        curve.getTangent(u, tVec).normalize();

        // Smooth S-curve twist along the strap: flat at top anchor, pinched twist in middle, aligned at clamp!
        const smoothU = u * u * (3 - 2 * u);
        const twistAngle = totalTwist * smoothU;

        // Construct right vector twisted around strap axis and orthogonalized to tangent
        rightVec.set(Math.cos(twistAngle), 0, Math.sin(twistAngle));
        rightVec.addScaledVector(tVec, -rightVec.dot(tVec)).normalize();

        // Compute outward surface normal so specular studio lighting catches the twisted fold
        normVec.crossVectors(tVec, rightVec).normalize();

        const idxL = i * 2;
        const idxR = idxL + 1;

        posAttr.setXYZ(
          idxL,
          pPt.x - rightVec.x * RIBBON_HALF_W,
          pPt.y - rightVec.y * RIBBON_HALF_W,
          pPt.z - rightVec.z * RIBBON_HALF_W
        );
        posAttr.setXYZ(
          idxR,
          pPt.x + rightVec.x * RIBBON_HALF_W,
          pPt.y + rightVec.y * RIBBON_HALF_W,
          pPt.z + rightVec.z * RIBBON_HALF_W
        );

        normAttr.setXYZ(idxL, normVec.x, normVec.y, normVec.z);
        normAttr.setXYZ(idxR, normVec.x, normVec.y, normVec.z);
      }

      posAttr.needsUpdate = true;
      normAttr.needsUpdate = true;
      ribbonGeom.computeBoundingSphere();

      // Gentle rotational stabilization
      ang.copy(card.current.angvel());
      card.current.setAngvel({ x: ang.x, y: ang.y - rotEuler.y * 0.25, z: ang.z }, true);
    }
  });

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    colliders: false as const,
    angularDamping: 2.3,
    linearDamping: 2.2,
  };

  return (
    <>
      <RigidBody position={[anchorX, anchorY, 0]} ref={fixed} {...segmentProps} type="fixed" />
      <RigidBody position={[anchorX + 0.12, anchorY - 0.4, 0]} ref={j1} {...segmentProps}>
        <BallCollider args={[0.08]} />
      </RigidBody>
      <RigidBody position={[anchorX + 0.22, anchorY - 0.8, 0]} ref={j2} {...segmentProps}>
        <BallCollider args={[0.08]} />
      </RigidBody>
      <RigidBody position={[anchorX + 0.3, anchorY - 1.2, 0]} ref={j3} {...segmentProps}>
        <BallCollider args={[0.08]} />
      </RigidBody>

      <RigidBody
        position={[anchorX + 0.34, anchorY - 2.45, 0]}
        ref={card}
        {...segmentProps}
        type={dragged ? 'kinematicPosition' : 'dynamic'}
      >
        <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.05]} />
        <group
          ref={cardVisualRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onPointerDown={(e) => {
            e.stopPropagation();
            (e.target as HTMLElement & { setPointerCapture?: (id: number) => void })
              ?.setPointerCapture?.(e.pointerId);
            pointerDownPos.current = { x: e.clientX, y: e.clientY };
            if (card.current) {
              setDragged(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())));
            }
          }}
          onPointerUp={(e) => {
            e.stopPropagation();
            (e.target as HTMLElement & { releasePointerCapture?: (id: number) => void })
              ?.releasePointerCapture?.(e.pointerId);
            setDragged(false);

            if (pointerDownPos.current) {
              const dx = e.clientX - pointerDownPos.current.x;
              const dy = e.clientY - pointerDownPos.current.y;
              if (Math.hypot(dx, dy) < 7) {
                onToggleFlip();
              }
            }
            pointerDownPos.current = null;
          }}
        >
          {/* Rounded 3D Extruded Card Core */}
          <mesh geometry={bodyGeom} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#E4E6EB"
              metalness={0.25}
              roughness={0.24}
              clearcoat={0.9}
              clearcoatRoughness={0.14}
            />
          </mesh>

          {/* Front Face: Ultra-HD Full-Bleed Photo */}
          {frontTex && (
            <mesh geometry={faceGeom} position={[0, 0, CARD_DEPTH / 2 + 0.014]}>
              <meshPhysicalMaterial
                map={frontTex}
                clearcoat={1}
                clearcoatRoughness={0.12}
                roughness={0.2}
                metalness={0.04}
              />
            </mesh>
          )}

          {/* Back Face: Ultra-HD Crisp White Name & NIM */}
          {backTex && (
            <mesh
              geometry={faceGeom}
              position={[0, 0, -(CARD_DEPTH / 2 + 0.014)]}
              rotation={[0, Math.PI, 0]}
            >
              <meshPhysicalMaterial
                map={backTex}
                clearcoat={1}
                clearcoatRoughness={0.14}
                roughness={0.22}
                metalness={0.06}
              />
            </mesh>
          )}

          {/* Realistic Brushed Silver Ring + Slim Metallic Strap Clamp */}
          <mesh position={[0, CARD_H / 2 + 0.04, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.12, 0.025, 16, 32]} />
            <meshStandardMaterial color="#E4E4E7" metalness={0.95} roughness={0.16} />
          </mesh>
          <mesh position={[0, CARD_H / 2 + 0.21, 0]}>
            <boxGeometry args={[0.33, 0.17, 0.08]} />
            <meshStandardMaterial color="#3F3F46" metalness={0.78} roughness={0.28} />
          </mesh>
        </group>
      </RigidBody>

      {/* Real 3D Double-Sided Twisting White Woven Lanyard Ribbon */}
      <mesh geometry={ribbonGeom}>
        <meshStandardMaterial
          map={bandTex ?? undefined}
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={0.22}
          side={THREE.DoubleSide}
          roughness={0.55}
          metalness={0.04}
        />
      </mesh>
    </>
  );
}

class LanyardErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

interface Lanyard3DProps {
  info: LanyardCardInfo;
  anchorSide?: 'left' | 'center';
  onDraggingChange?: (dragging: boolean) => void;
  className?: string;
}

export function Lanyard3D({
  info,
  anchorSide = 'center',
  onDraggingChange,
  className = '',
}: Lanyard3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fallback = (
    <div className="flex h-full w-full items-center justify-center p-6">
      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="relative aspect-[2/3] w-[260px] overflow-hidden rounded-[26px] border border-white/20 bg-white text-center shadow-2xl"
      >
        {!flipped ? (
          <img
            src={info.photo}
            alt={info.name}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-[#F8F9FA] p-6 text-[#18181B]">
            <p className="text-xs font-extrabold text-[#D9385A]">MASAK&apos;O · CASE STUDY</p>
            <p className="mt-4 font-display text-xl font-extrabold">{info.name}</p>
            <p className="mt-1 text-xs text-[#6C757D]">{info.role}</p>
            <span className="mt-4 rounded-full border-2 border-[#D9385A] bg-white px-4 py-1.5 text-xs font-extrabold tabular-nums">
              NIM · {info.nim}
            </span>
          </div>
        )}
      </button>
    </div>
  );

  return (
    <div ref={wrapperRef} className={`relative h-full w-full ${className}`}>
      {visible ? (
        <LanyardErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0, 12.6], fov: 26 }}
              gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
            >
              <ambientLight intensity={Math.PI * 0.92} />
              <Physics interpolate gravity={[0, -34, 0]} timeStep={1 / 60}>
                <BandScene
                  info={info}
                  flipped={flipped}
                  anchorSide={anchorSide}
                  onToggleFlip={() => setFlipped((v) => !v)}
                  onDraggingChange={(d) => onDraggingChange?.(d)}
                />
              </Physics>
              <Environment blur={0.75}>
                <Lightformer
                  intensity={2.4}
                  color="#FFFFFF"
                  position={[0, -1, 5]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={3.2}
                  color="#FFF4E6"
                  position={[-1, -1, 1]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={2.6}
                  color="#FCE8EC"
                  position={[1, 1, 1]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={6.5}
                  color="#FFFFFF"
                  position={[-10, 0, 14]}
                  rotation={[0, Math.PI / 2, Math.PI / 3]}
                  scale={[100, 10, 1]}
                />
              </Environment>
            </Canvas>
          </Suspense>
        </LanyardErrorBoundary>
      ) : (
        fallback
      )}

      <div
        className={`pointer-events-none absolute bottom-6 whitespace-nowrap rounded-full border border-white/15 bg-[#121215]/80 px-3.5 py-1 text-[11px] font-medium text-white/75 backdrop-blur-md ${
          anchorSide === 'left' ? 'left-[32%] -translate-x-1/2' : 'left-1/2 -translate-x-1/2'
        }`}
      >
        {flipped
          ? 'Sisi belakang · Klik lagi untuk kembali ke foto'
          : 'Tarik bebas ke seluruh area · Klik kartu untuk membalik'}
      </div>
    </div>
  );
}
