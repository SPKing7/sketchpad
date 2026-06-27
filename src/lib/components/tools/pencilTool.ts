import paper, { Color, Path } from 'paper';
import { setLayerName } from '$lib/stores/layerStateStore';

let path: paper.Path;
let isDrawing = false;

const tool = new paper.Tool();

tool.onMouseDown = (event: paper.ToolEvent) => {
	isDrawing = true;

	path = new Path();
	path.strokeWidth = 2;
	path.strokeCap = 'round';
	path.strokeColor = new Color('black');
	path.add(event.point);
};

tool.onMouseMove = (event: paper.ToolEvent) => {
	if (isDrawing) {
		path.add(event.point);
	}
};

tool.onMouseUp = () => {
	isDrawing = false;
	if (path) {
		setLayerName(path, path.name);
	}
};

export default tool;
