import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreateTicketForm } from '@/components/tickets/CreateTicketForm';

export default function CreateTicketPage() {
  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">创建工单</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateTicketForm />
        </CardContent>
      </Card>
    </div>
  );
}
