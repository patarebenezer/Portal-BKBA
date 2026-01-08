import { Icon, Input, InputGroup, InputRightElement } from '@chakra-ui/react';
import { id } from 'date-fns/locale';
import React, { forwardRef } from 'react';
import ReactDatePicker from 'react-datepicker';
import { GoCalendar } from 'react-icons/go';

import 'react-datepicker/dist/react-datepicker.css';

const customDateInput = (
	{
		value,
		fontSize,
		onClick,
		onChange,
		placeholder,
	}: {
		value?: string;
		placeholder?: string;
		fontSize: string;
		onClick?: (event: React.MouseEvent<HTMLInputElement>) => void;
		onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
	},
	ref: React.Ref<HTMLInputElement>
) => (
	<Input
		autoComplete="off"
		w="full"
		background="white"
		fontSize={['xs', fontSize]}
		value={value}
		ref={ref}
		onClick={onClick}
		onChange={onChange}
		placeholder={placeholder}
	/>
);

customDateInput.displayName = 'DateInput';

const CustomInput = forwardRef(customDateInput);

interface DatePickerProps {
	isClearable?: boolean;
	onChange: (date: Date) => void;
	selectedDate: Date | null | undefined;
	showPopperArrow?: boolean;
	showTime?: boolean;
	name: string;
	dateFormat?: string;
	fontSize?: string;
	placeholder?: string;
}

const DatePicker = ({
	showTime = false,
	dateFormat = 'd MMMM yyyy',
	selectedDate,
	fontSize = 'sm',
	name,
	placeholder,
	onChange,
	...props
}: DatePickerProps) => {
	return (
		<InputGroup>
			<ReactDatePicker
				selected={selectedDate}
				onChange={onChange}
				customInput={<CustomInput fontSize={fontSize} />}
				showTimeSelect={showTime}
				locale={id}
				dateFormat={dateFormat}
				placeholderText={placeholder}
				name={name}
				{...props}
			/>
			<InputRightElement>
				<Icon as={GoCalendar} color="gray.500" boxSize={4} />
			</InputRightElement>
		</InputGroup>
	);
};

export default DatePicker;
