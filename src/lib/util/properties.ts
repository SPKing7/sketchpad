import paper from 'paper';

export const getFill = (items: paper.Item | paper.Item[]): paper.Color[] => {
	if (Array.isArray(items)) {
		return items.map((item) => item.fillColor as paper.Color);
	}
	return [(items as paper.Item).fillColor as paper.Color];
};

export const setFill = (items: paper.Item | paper.Item[], color: paper.Color): void => {
	if (Array.isArray(items)) {
		items.forEach((item) => {
			item.fillColor = color;
		});
	} else {
		(items as paper.Item).fillColor = color;
	}
};

export const getFillOpacity = (items: paper.Item | paper.Item[]): number => {
	if (Array.isArray(items)) {
		return items[0]?.fillColor?.alpha ?? 1;
	}

	return (items as paper.Item).fillColor?.alpha ?? 1;
};

export const setFillOpacity = (items: paper.Item | paper.Item[], opacity: number): void => {
	if (Array.isArray(items)) {
		items.forEach((item) => {
			if (!item.fillColor) return;

			const color = new paper.Color(item.fillColor);
			color.alpha = opacity;
			item.fillColor = color;
		});
		return;
	}

	const item = items as paper.Item;
	if (!item.fillColor) return;

	const color = new paper.Color(item.fillColor);
	color.alpha = opacity;
	item.fillColor = color;
};

export const getStroke = (items: paper.Item | paper.Item[]): paper.Color[] => {
	if (Array.isArray(items)) {
		return items.map((item) => item.strokeColor as paper.Color);
	}
	return [(items as paper.Item).strokeColor as paper.Color];
};

export const setStroke = (items: paper.Item | paper.Item[], color: paper.Color): void => {
	if (Array.isArray(items)) {
		items.forEach((item) => {
			item.strokeColor = color;
		});
	} else {
		(items as paper.Item).strokeColor = color;
	}
};

export const getStrokeOpacity = (items: paper.Item | paper.Item[]): number => {
	if (Array.isArray(items)) {
		return items[0]?.strokeColor?.alpha ?? 1;
	}

	return (items as paper.Item).strokeColor?.alpha ?? 1;
};

export const setStrokeOpacity = (items: paper.Item | paper.Item[], opacity: number): void => {
	if (Array.isArray(items)) {
		items.forEach((item) => {
			if (!item.strokeColor) return;

			const color = new paper.Color(item.strokeColor);
			color.alpha = opacity;
			item.strokeColor = color;
		});
		return;
	}

	const item = items as paper.Item;
	if (!item.strokeColor) return;

	const color = new paper.Color(item.strokeColor);
	color.alpha = opacity;
	item.strokeColor = color;
};
