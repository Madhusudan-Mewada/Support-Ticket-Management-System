export default function Options({ values }) {
  return values.map((value) => <option key={value}>{value}</option>);
}
