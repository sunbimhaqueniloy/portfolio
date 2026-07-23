import Container from "../ui/Container";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">

      <Container>

        <div className="flex justify-between items-center py-8">

          <h1 className="text-xl font-semibold tracking-widest">
            NILOY
          </h1>

          <ul className="flex gap-10">

            <li>Work</li>
            <li>Journey</li>
            <li>Lab</li>
            <li>Contact</li>

          </ul>

        </div>

      </Container>

    </nav>
  );
}

export default Navbar;