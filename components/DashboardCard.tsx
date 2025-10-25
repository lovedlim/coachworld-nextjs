import Link from 'next/link';

interface DashboardCardProps {
  icon: string;
  title: string;
  subtitle: string;
  link: string;
}

export default function DashboardCard({
  icon,
  title,
  subtitle,
  link,
}: DashboardCardProps) {
  return (
    <Link href={link}>
      <div className="panel panel-primary hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{title}</div>
            <div className="text-gray-600 text-sm">{subtitle}</div>
          </div>
          <div className="text-5xl opacity-50">{icon}</div>
        </div>
      </div>
    </Link>
  );
}
