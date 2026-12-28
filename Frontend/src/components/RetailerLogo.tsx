import REILogo from '@/assets/REI_idsW56ot2c_0.svg';

interface Props {
	retailer: string;
}

function RetailerLogo({ retailer }: Props) {
	if (retailer === 'rei') return <img src={REILogo} alt="REI" width="50" />;

	return <span className="text-sm font-semibold capitalize">{retailer}</span>;
}

export default RetailerLogo;
