function About() {
  const div = document.createElement("div");

  const h1 = document.createElement("h1");
  h1.innerText = "About Blabla Restaurant";

  const p = document.createElement("p");
  p.innerText = "Founded in 2008";

  div.appendChild(h1);
  div.appendChild(p);
  return div;
}

export default About;
