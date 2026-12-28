import REILogo from '@/assets/REI_idsW56ot2c_0.svg';

interface Props {
	retailer: string;
}

function RetailerLogo({ retailer }: Props) {
	return (
		<span className="flex h-8 w-24 items-center">
			{retailer === 'rei' ? (
				<img src={REILogo} alt="REI" className="h-7 w-auto" />
			) : (
				<span className="truncate text-sm font-semibold capitalize">
					{retailer}
				</span>
			)}
		</span>
	);
}

export default RetailerLogo;
