(() => {
  const p = (n) => String(n).padStart(2, "0"),
    iso = (d) => `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`,
    add = (d, n) => {
      const x = new Date(d);
      x.setDate(x.getDate() + n);
      return x;
    };
  function easter(y) {
    const a = y % 19,
      b = Math.floor(y / 100),
      c = y % 100,
      d = Math.floor(b / 4),
      e = b % 4,
      f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4),
      k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7,
      m = Math.floor((a + 11 * h + 22 * l) / 451),
      mo = Math.floor((h + l - 7 * m + 114) / 31),
      da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  function fr(y) {
    const e = easter(y);
    return [
      [`${y}-01-01`, "Jour de l’an"],
      [iso(add(e, 1)), "Lundi de Pâques"],
      [`${y}-05-01`, "Fête du Travail"],
      [`${y}-05-08`, "Victoire 1945"],
      [iso(add(e, 39)), "Ascension"],
      [iso(add(e, 50)), "Lundi de Pentecôte"],
      [`${y}-07-14`, "Fête nationale"],
      [`${y}-08-15`, "Assomption"],
      [`${y}-11-01`, "Toussaint"],
      [`${y}-11-11`, "Armistice"],
      [`${y}-12-25`, "Noël"],
    ].map(([date, title]) => ({ date, title, type: "fr" }));
  }
  function ch(y) {
    const e = easter(y),
      o = [
        [`${y}-01-01`, "Nouvel An (NE)"],
        [`${y}-03-01`, "Instauration de la République de Neuchâtel"],
        [iso(add(e, -2)), "Vendredi Saint (NE)"],
        [`${y}-05-01`, "Fête du Travail (NE)"],
        [iso(add(e, 39)), "Ascension (NE)"],
        [`${y}-08-01`, "Fête nationale suisse (NE)"],
        [`${y}-12-25`, "Noël (NE)"],
      ].map(([date, title]) => ({ date, title, type: "ch" }));
    if (new Date(y, 0, 1).getDay() === 0)
      o.push({ date: `${y}-01-02`, title: "2 janvier férié (NE)", type: "ch" });
    if (new Date(y, 11, 25).getDay() === 0)
      o.push({
        date: `${y}-12-26`,
        title: "26 décembre férié (NE)",
        type: "ch",
      });
    return o;
  }
  window.HUB_HOLIDAYS = { fr, ch, iso, add };
})();
