import "./styles.css";
import { useState, useEffect } from "react";

function Controls() {
  const [city, choose] = useState("Delhi");
  const [msg, set] = useState("");
  useEffect(() => {
    const cities = {
      Delhi: [28.61, 77.21, 29],
      Paris: [48.85, 2.35, 15],
      Tokyo: [35.68, 139.69, 19],
    };
    const [lat, lon, sample] = cities[city];
    const controller = new AbortController();
    let active = true;
    const id = setTimeout(() => controller.abort(), 5000);
    set("Loading");
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current=temperature_2m",
      { signal: controller.signal },
    )
      .then((r) => r.json())
      .then((data) => {
        if (active) set(data.current.temperature_2m + " °C");
      })
      .catch(() => {
        if (active) set("Mock • " + sample + " °C");
      });
    return () => {
      active = false;
      clearTimeout(id);
      controller.abort();
    };
  }, [city]);
  return (
    <>
      <select aria-label="City" onChange={(e) => choose(e.target.value)}>
        <option>Delhi</option>
        <option>Paris</option>
        <option>Tokyo</option>
      </select>
      <output>{msg}</output>
      <a href="https://open-meteo.com/">Open-Meteo</a>
    </>
  );
}
export default function App() {
  return (
    <section className="mini-weather">
      <Controls />
    </section>
  );
}
