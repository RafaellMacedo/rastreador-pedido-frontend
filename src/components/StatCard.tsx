import { Card, CardContent, Typography } from "@mui/material";

interface StatCardProps {
  title: string;
  value: number;
}

function StatCard({ title, value }: StatCardProps) {
  return (
    <Card>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>

        <Typography variant="h4" mt={1}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default StatCard;
