import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ExternalLink, Pencil } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '#/components/ui/table'
import { listEditedPages } from '#/features/site-blocks/page-blocks.service'
import { AdminPageHeader } from '../components/AdminPageHeader'
import { SITE_PAGES, type SitePage } from './inventory'

const GROUPS = [...new Set(SITE_PAGES.map((p) => p.group))]
const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

/** Admin › Pages: todas las páginas del sitio y dónde se edita cada una. */
export function PagesListPage() {
  const edited = useQuery({ queryKey: ['page-blocks'], queryFn: listEditedPages })
  return (
    <div className="space-y-6">
      <AdminPageHeader title="Pages" description="Every page of the website. Edit its sections, add new ones, hide or reorder them, with a live preview." />
      {GROUPS.map((g) => (
        <Card key={g}>
          <CardHeader><CardTitle>{g}</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[220px]">Page</TableHead>
                  <TableHead>What you can edit</TableHead>
                  <TableHead className="w-[220px] text-right" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {SITE_PAGES.filter((p) => p.group === g).map((p) => (
                  <Row key={p.path} page={p} editedAt={edited.data?.[p.path]} />
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function Row({ page: p, editedAt }: { page: SitePage; editedAt?: string }) {
  const e = p.editor
  return (
    <TableRow>
      <TableCell>
        <div className="font-medium">{p.name}</div>
        <a href={p.path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline">
          {p.path} <ExternalLink className="size-3" />
        </a>
      </TableCell>
      <TableCell className="text-sm whitespace-normal text-muted-foreground">
        {e.kind === 'sections' && (
          <span className="flex flex-wrap items-center gap-2">
            <Badge>Sections editor</Badge>
            Every section, plus new ones. {editedAt ? `Last published ${fmt(editedAt)}.` : 'Showing the original design.'}
          </span>
        )}
        {e.kind === 'own' && e.what}
        {e.kind === 'soon' && <Badge variant="outline">Coming soon</Badge>}
      </TableCell>
      <TableCell className="text-right">
        {e.kind === 'sections' && (
          <Button asChild size="sm">
            <Link to="/app/pages/edit" search={{ path: p.path }}><Pencil /> Edit page</Link>
          </Button>
        )}
        {e.kind === 'own' && (
          <Button asChild size="sm" variant="outline">
            <Link to={e.to}><Pencil /> Open editor</Link>
          </Button>
        )}
      </TableCell>
    </TableRow>
  )
}
