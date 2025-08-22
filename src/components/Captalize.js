export default function Capitalize(str) {
  console.log(
    str
      .split(' ')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ')
  );
}
