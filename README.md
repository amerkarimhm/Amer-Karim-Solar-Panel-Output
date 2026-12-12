# Amer Karim - Solar Panel Output

What a solar panel gives from the sunshine falling on it, as a working page: the power, the energy in a day
and a month, how much panel a target needs, and two panels side by side.

Every number on the page comes from `lib.js`, the same file the test suite runs.

- Live page: https://amerkarimhm.github.io/Amer-Karim-Solar-Panel-Output/
- Source: https://github.com/amerkarimhm/Amer-Karim-Solar-Panel-Output

## What it does

- **The power**: the irradiance on the panel times its area times its efficiency, so two square metres at
  1000 watts per square metre and 20 per cent is 400 watts, and a bigger panel at a lower efficiency can
  give the same power.
- **The energy**: the power times the hours of full sunshine the place actually gets, in a day and in a
  month, in watt hours and in kilowatt hours, which are the units a bill or a battery is quoted in.
- **The panel a target needs**: the area that would make a stated daily energy at this sunshine and this
  efficiency, which is the question asked when someone wants to run a pump or a light.
- **Two panels**: each one's month side by side, the difference between them, and which one is better for
  the space, so the comparison is made on the energy rather than on the efficiency alone.
- Refusals: a zero area, irradiance, peak hours, days or target energy, and an efficiency that is not a
  fraction between zero and one.

## Run the tests

```bash
npm test
```

Eight groups cover the power, a day of energy, a month, the area for a target, one panel in full, two panels
compared, what is refused, and the file defining the global the page calls.

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module, because Node takes the
`module.exports` path and would otherwise hide a broken browser global.

## Files

- `lib.js` - the power, the energy, the area and the comparison, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/solar.test.mjs` - the suite.

## License

MIT, Amer Karim.