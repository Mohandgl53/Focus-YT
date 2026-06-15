interface Props {
  title: string;
  value: string | number;
}

export default function AnalyticsCard({ title, value }: Props) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: 8,
      padding: 16,
      marginBottom: 12
    }}>
      <h3>{title}</h3>
      <strong>{value}</strong>
    </div>
  );
}
