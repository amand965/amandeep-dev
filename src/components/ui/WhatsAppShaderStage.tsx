import { Cube3DView } from '@/components/three/Cube3DView';

export function WhatsAppShaderStage() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#09090d]">
      <Cube3DView compact />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-transparent"
      />
    </div>
  );
}
