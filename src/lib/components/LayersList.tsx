import { useState } from 'react';
import paper from 'paper';
import { useStoreValue } from '$lib/hooks/useStoreValue';
import {
	getLayerItems,
	layersVersionStore,
	selectObject,
	selectedItemsStore,
	moveLayerItem,
	removeLayerItem,
	unselectAll
} from '$lib/stores/layerStateStore';

type DropPosition = 'above' | 'below';

const LayersList = () => {
	useStoreValue(layersVersionStore);
	const selectedItems = useStoreValue(selectedItemsStore);
	const layerItems = getLayerItems();
	const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
	const [dropTargetId, setDropTargetId] = useState<string | null>(null);
	const [dropPosition, setDropPosition] = useState<DropPosition>('above');

	const selectLayer = (item: paper.Item) => {
		unselectAll();
		selectObject(item);
	};

	const clearDragState = () => {
		setDraggedItemId(null);
		setDropTargetId(null);
	};

	const handleDragStart = (event: React.DragEvent<HTMLDivElement>, item: paper.Item) => {
		event.dataTransfer.effectAllowed = 'move';
		event.dataTransfer.setData('text/plain', String(item.id));
		setDraggedItemId(String(item.id));
	};

	const handleDragOver = (event: React.DragEvent<HTMLDivElement>, item: paper.Item) => {
		event.preventDefault();
		const rect = event.currentTarget.getBoundingClientRect();
		const isAbove = event.clientY < rect.top + rect.height / 2;
		setDropTargetId(String(item.id));
		setDropPosition(isAbove ? 'above' : 'below');
	};

	const handleDrop = (event: React.DragEvent<HTMLDivElement>, targetItem: paper.Item) => {
		event.preventDefault();
		const draggedId = draggedItemId ?? event.dataTransfer.getData('text/plain');
		const draggedItem = layerItems.find((item) => String(item.id) === draggedId);
		if (!draggedItem || draggedItem === targetItem) {
			clearDragState();
			return;
		}

		moveLayerItem(draggedItem, targetItem, dropPosition);
		clearDragState();
	};

	return (
		<div className="layers-list">
			<div className="title">Layers</div>
			<div className="layers-list-items">
				{layerItems.length === 0 ? <div className="layers-empty">No layers yet</div> : null}
				{layerItems.map((item, index) => {
					const isSelected = selectedItems.has(item);
					const name = item.name || `Component ${index}`;
					const itemId = String(item.id);
					const isDragging = draggedItemId === itemId;
					const isDropTarget = dropTargetId === itemId;

					return (
						<div
							key={item.id}
							className={`layer-row${isSelected ? ' selected' : ''}${
								isDropTarget ? ` drop-${dropPosition}` : ''
							}${isDragging ? ' dragging' : ''}`}
							draggable
							onDragStart={(event) => handleDragStart(event, item)}
							onDragOver={(event) => handleDragOver(event, item)}
							onDrop={(event) => handleDrop(event, item)}
							onDragEnd={clearDragState}
						>
							<button type="button" className="layer-row-main" onClick={() => selectLayer(item)}>
								<span className="layer-row-dot" />
								<span className="layer-row-name">{name}</span>
							</button>
							<button
								type="button"
								className="layer-row-delete"
								onClick={() => removeLayerItem(item)}
								aria-label={`Delete ${name}`}
								title={`Delete ${name}`}
							>
								Delete
							</button>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default LayersList;
