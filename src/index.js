export function run(args) {
  const name = args[0] || 'world';
  console.log(`Hello, ${name}!`);
  return 0;
}
