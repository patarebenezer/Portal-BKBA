import ButtonLink from '@/components/links/ButtonLink';

interface EditButtonProps {
	aduanId?: string;
}

const EditButton: React.FC<EditButtonProps> = ({ aduanId }) => {
	return (
		<ButtonLink
			href={`/madrasah/safeguard/aduan/form/${aduanId}`}
			buttonProps={{
				bg: 'white',
				size: 'sm',
				borderRadius: 'base',
				w: '70px',
				border: '1px solid',
				borderColor: 'gray.300',
				fontWeight: 500,
			}}
		>
			Ubah
		</ButtonLink>
	);
};

export default EditButton;
