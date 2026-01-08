const akronim = ['apbn', 'di', 'dki'];

export const toCapitalize = (text = '', isSnakeCase = false): string => {
	const arrText = isSnakeCase ? text.split('_') : text.split(' ');
	for (let i = 0; i < arrText.length; i++) {
		if (akronim.includes(arrText[i])) {
			arrText[i] = arrText[i].toUpperCase();
		} else {
			arrText[i] = arrText[i].charAt(0).toUpperCase() + arrText[i].slice(1);
		}
	}
	return arrText.join(' ');
};
