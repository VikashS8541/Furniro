import Container from "../common/Container";

const Header = () => {
  return (
    <header className="bg-white">
      <Container className="flex items-center justify-between py-5">
        <h2>Furniro</h2>
        <nav>Navigation</nav>
        <div>Icons</div>
      </Container>
    </header>
  );
};

export default Header;