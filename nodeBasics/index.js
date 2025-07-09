import chalk from 'chalk';

console.log(chalk.bold.italic.bgRed('JavaScript'), chalk.blue.underline.bold('is the magic behind every interactive moment on the web — turning static pages into living, breathing experiences!'));

console.log(chalk.blue('Hello world!'));
console.log(chalk.red('Hello world!'));
console.log(chalk.blue('Hello') + ' World' + chalk.red('!'));
console.log(chalk.blue('Hello', 'World!', 'Foo', 'bar', 'biz', 'baz'));
console.log(chalk.red('Hello', chalk.underline.bgBlue('world') + '!'));
console.log(chalk.green(
	'I am a green line ' +
	chalk.blue.underline.bold('with a blue substring') +
	' that becomes green again!'
));
console.log(chalk.rgb(123, 45, 67).underline('Underlined reddish color'));
console.log(chalk.red.bold('Bold gray!'));
console.log(`
CPU: ${chalk.red('90%')}
RAM: ${chalk.green('40%')}
DISK: ${chalk.yellow('70%')}
`);