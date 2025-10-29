function Home() {
  const div = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.innerText = "Welcome to Blabla Restaurant";

  div.appendChild(h1);
  return div;
}

export default Home;
