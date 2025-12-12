import { extract_inputs } from './inputs.utils';

export function to_raycast_snippet(prompts: Array<{ title: string; prompt: string }>) {
	const raycast_snippet = new URL('raycast://snippets/import');

	for (const { title, prompt } of prompts) {
		const variables = extract_inputs(prompt).split(',');
		let text = prompt;
		for (const variable of variables) {
			text = text.replace(new RegExp(`{{${variable}}}`, 'g'), `{argument name="${variable}"}`);
		}
		raycast_snippet.searchParams.append(
			'snippet',
			JSON.stringify({
				name: title,
				text,
				keyword: '!' + title
			})
		);
	}

	return raycast_snippet.toString().replaceAll('+', '%20');
}
