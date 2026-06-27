import Input from './Input';

interface OpacityInputProps {
	opacity: number;
	setOpacity: (opacity: number) => void;
}

const OpacityInput = ({ opacity, setOpacity }: OpacityInputProps) => {
	// hardcoding the symbol value %
	const displayOpacity = `${Math.round(opacity * 100)}%`;

	// function name doesn't match
	const handleOpacityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const nextOpacity = parseFloat(event.currentTarget.value) / 100;
		if (Number.isNaN(nextOpacity)) return;
		setOpacity(nextOpacity);
	};

	return (
		<div className="opacity-input-wrapper">
			<Input
				type="text"
				value={displayOpacity}
				onChange={handleOpacityChange}
				onFocus={(event) => event.currentTarget.select()}
			/>
		</div>
	);
};

export default OpacityInput;
