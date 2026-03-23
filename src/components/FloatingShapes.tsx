export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Orange cubes */}
      <div className="absolute top-20 right-[20%] w-12 h-12 bg-primary/30 rounded-lg rotate-45 animate-float" />
      <div className="absolute top-[40%] left-[10%] w-8 h-8 bg-primary/20 rounded-lg rotate-12 animate-float-slow" />
      <div className="absolute bottom-[20%] right-[15%] w-16 h-16 bg-primary/15 rounded-xl rotate-[30deg] animate-float" />
      <div className="absolute top-[60%] right-[40%] w-6 h-6 bg-primary/25 rounded-md rotate-45 animate-float-slow" />
      {/* Gradient orbs */}
      <div className="absolute top-[30%] right-[5%] w-24 h-24 rounded-full bg-primary/10 blur-xl animate-float-slow" />
      <div className="absolute bottom-[30%] left-[5%] w-32 h-32 rounded-full bg-primary/5 blur-2xl animate-float" />
    </div>
  );
}
