import Container from "../../components/ui/Container";

function HeroText() {
  return (
    <Container>
      <div className="min-h-screen flex flex-col justify-center">

        <p className="uppercase tracking-[0.35em] text-sm text-zinc-500 mb-8">
          SOFTWARE ENGINEER • AI • UI/UX
        </p>

        <h1 className="text-7xl md:text-[9rem] font-bold leading-[0.9] tracking-tight">
          SUNBIM
        </h1>

        <h1 className="text-7xl md:text-[9rem] font-bold leading-[0.9] tracking-tight">
          HAQUE
        </h1>

        <h1 className="text-7xl md:text-[9rem] font-bold leading-[0.9] tracking-tight">
          NILOY
        </h1>

        <p className="mt-10 max-w-xl text-lg leading-8 text-zinc-400">
          Building thoughtful software, AI systems,
          and digital experiences with a focus on
          performance, usability, and design.
        </p>

      </div>
    </Container>
  );
}

export default HeroText;