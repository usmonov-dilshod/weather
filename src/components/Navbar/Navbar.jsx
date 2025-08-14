import { useEffect, useState } from "react";
import { images } from "../../assets/image";
import s from "./navbar.module.scss";
import { getLatLon } from "../../store/features/weather";
import { useDispatch } from "react-redux";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [bulp, setBulp] = useState("light");
  const dispatch = useDispatch();
  const getWeather = (event) => {
    const city = query.trim();
    if (event.key == "Enter" && city) {
      dispatch(getLatLon(city));
    }
  };

  const setTheme = () => {
    if (bulp == "light") {
      setBulp("dark");
    } else {
      setBulp("light");
    }
  };

  useEffect(() => {
    let localBulp = localStorage.getItem("bulp");
    // localBulp = JSON.parse(localBulp)
    setBulp(localBulp);
  }, []);

  useEffect(() => {
    localStorage.setItem("bulp", bulp);
    if (bulp == "light") {
        document.body.classList.remove("active");
      } else {
        document.body.classList.add("active");
      }
  }, [bulp]);
  return (
    <header className={s.header}>
      <a href="" className={s.logo}>
        <img src={images.logo} alt="" />
        vue weather
      </a>
      <div className={s.search}>
        <img onClick={setTheme} src={images.city} alt="" />
        <input
          onKeyDown={getWeather}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
          type="text"
          className={s.search__input}
          placeholder="Выбрать город"
        />
      </div>
    </header>
  );
};

export default Navbar;
