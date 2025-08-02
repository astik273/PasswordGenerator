import Password from "../components/Password";

export default function Home() {
  return (
    <div style={{ padding: "1rem",
     display: "flex",
    flexDirection: "column",
    alignItems: "center" }}>
      <h2 style={{paddingBottom:"40px"}}>Password Generator</h2>
      <Password/>
    </div>
  );
}
