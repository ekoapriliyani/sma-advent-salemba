import Link from 'next/link';
import { downloadables } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText } from 'lucide-react';

export default function DownloadPage() {
  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <Download className="h-16 w-16 mx-auto text-primary" />
        <h1 className="text-4xl font-bold mt-4">Pusat Download</h1>
        <p className="text-lg text-muted-foreground mt-2">Unduh formulir, kalender, dan dokumen penting lainnya.</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {downloadables.map((item) => (
          <Card key={item.id}>
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <FileText className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              <Button asChild>
                <Link href={item.fileUrl} download>
                  <Download className="mr-2 h-4 w-4" />
                  Unduh
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
