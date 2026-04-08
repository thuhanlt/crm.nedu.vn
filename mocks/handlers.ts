import { http, HttpResponse } from 'msw';
import { MOCK_LEADS, MOCK_ADVISORS } from './data/leads';
import { MOCK_TASKS } from './data/tasks';
import { Lead, FollowUpTask, LeadNote } from '@/lib/types';
import { calculateInitialScore, } from '@/lib/scoring';
import { getScoreLabel } from '@/lib/constants';

// In-memory mutable copies
let leads: Lead[] = [...MOCK_LEADS];
let tasks: FollowUpTask[] = [...MOCK_TASKS];
let notes: LeadNote[] = [
  {
    id: 'note-1',
    lead_id: '1',
    note_type: 'spin_s',
    content: 'Đang làm nhân viên văn phòng 3 năm, muốn chuyển ngành',
    created_by: 'advisor-1',
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
  {
    id: 'note-2',
    lead_id: '1',
    note_type: 'spin_p',
    content: 'Cảm thấy công việc không có tương lai, thu nhập thấp',
    created_by: 'advisor-1',
    created_at: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
  },
];

export const handlers = [
  // GET /api/leads
  http.get('/api/leads', ({ request }) => {
    const url = new URL(request.url);
    const stage = url.searchParams.get('stage');
    const search = url.searchParams.get('search')?.toLowerCase() ?? '';
    const advisorId = url.searchParams.get('advisor_id');

    let result = [...leads];

    if (stage && stage !== 'all') {
      result = result.filter((l) => l.stage === stage);
    }
    if (search) {
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(search) ||
          l.phone.includes(search) ||
          l.need.toLowerCase().includes(search) ||
          l.channel.toLowerCase().includes(search)
      );
    }
    if (advisorId) {
      result = result.filter((l) => l.assigned_advisor_id === advisorId);
    }

    // Enrich with advisor profile
    const enriched = result.map((l) => ({
      ...l,
      assigned_advisor: MOCK_ADVISORS.find((a) => a.id === l.assigned_advisor_id),
    }));

    return HttpResponse.json({ success: true, data: enriched });
  }),

  // POST /api/leads
  http.post('/api/leads', async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    const score = calculateInitialScore(body as unknown as Parameters<typeof calculateInitialScore>[0]);
    const newLead: Lead = {
      id: Math.random().toString(36).slice(2),
      name: String(body.name ?? ''),
      phone: String(body.phone ?? ''),
      email: body.email ? String(body.email) : undefined,
      job: body.job ? String(body.job) : undefined,
      channel: (body.channel as Lead['channel']) ?? 'other',
      need: (body.need as Lead['need']) ?? 'unclear',
      budget: (body.budget as Lead['budget']) ?? 'unclear',
      stage: 'new',
      score,
      scoreLabel: getScoreLabel(score),
      assigned_advisor_id: body.assigned_advisor_id ? String(body.assigned_advisor_id) : undefined,
      initial_note: body.initial_note ? String(body.initial_note) : undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    leads = [newLead, ...leads];
    return HttpResponse.json({ success: true, data: newLead }, { status: 201 });
  }),

  // PATCH /api/leads/:id/stage
  http.patch('/api/leads/:id/stage', async ({ params, request }) => {
    const { id } = params;
    const body = (await request.json()) as { to_stage: Lead['stage']; note?: string };
    const idx = leads.findIndex((l) => l.id === id);
    if (idx === -1) {
      return HttpResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    leads[idx] = { ...leads[idx], stage: body.to_stage, updated_at: new Date().toISOString() };
    return HttpResponse.json({ success: true, data: leads[idx] });
  }),

  // GET /api/leads/hot
  http.get('/api/leads/hot', () => {
    const hot = leads
      .filter((l) => l.score >= 70)
      .sort((a, b) => b.score - a.score)
      .map((l) => ({
        ...l,
        assigned_advisor: MOCK_ADVISORS.find((a) => a.id === l.assigned_advisor_id),
      }));
    return HttpResponse.json({ success: true, data: hot });
  }),

  // GET /api/leads/stats
  http.get('/api/leads/stats', () => {
    const hot = leads.filter((l) => l.score >= 70).length;
    const warm = leads.filter((l) => l.score > 30 && l.score < 70).length;
    const cold = leads.filter((l) => l.score <= 30).length;

    const stats = {
      kpi: {
        totalLeadsThisMonth: 84,
        totalLeadsDelta: 12,
        activeConsulting: leads.filter((l) => l.stage === 'consulting').length,
        activeConsultingDelta: 5,
        closedWonThisMonth: leads.filter((l) => l.stage === 'closed_won').length,
        closedWonRate: 21.4,
        estimatedRevenue: 54000000,
        estimatedRevenueDelta: -8,
      },
      pipeline: {
        new: leads.filter((l) => l.stage === 'new').length,
        approaching: leads.filter((l) => l.stage === 'approaching').length,
        consulting: leads.filter((l) => l.stage === 'consulting').length,
        follow_up: leads.filter((l) => l.stage === 'follow_up').length,
        closed_won: leads.filter((l) => l.stage === 'closed_won').length,
      },
      scoreDistribution: { hot, warm, cold, total: leads.length },
    };
    return HttpResponse.json({ success: true, data: stats });
  }),

  // GET /api/leads/:id/notes
  http.get('/api/leads/:id/notes', ({ params }) => {
    const { id } = params;
    const leadNotes = notes.filter((n) => n.lead_id === id);
    return HttpResponse.json({ success: true, data: leadNotes });
  }),

  // POST /api/notes
  http.post('/api/notes', async ({ request }) => {
    const body = (await request.json()) as Partial<LeadNote>;
    const newNote: LeadNote = {
      id: Math.random().toString(36).slice(2),
      lead_id: String(body.lead_id ?? ''),
      note_type: body.note_type ?? 'general',
      content: String(body.content ?? ''),
      created_by: 'advisor-1',
      created_at: new Date().toISOString(),
    };
    notes = [...notes, newNote];
    return HttpResponse.json({ success: true, data: newNote }, { status: 201 });
  }),

  // GET /api/tasks
  http.get('/api/tasks', ({ request }) => {
    const url = new URL(request.url);
    const period = url.searchParams.get('period') ?? 'today';
    const todayStr = new Date().toISOString().slice(0, 10);

    const endOfWeek = new Date();
    endOfWeek.setDate(endOfWeek.getDate() + 6);
    const weekEnd = endOfWeek.toISOString().slice(0, 10);

    let result = tasks.filter((t) => t.status !== 'done' && t.status !== 'skipped');
    if (period === 'today') {
      result = result.filter((t) => t.due_date === todayStr);
    } else if (period === 'week') {
      result = result.filter((t) => t.due_date >= todayStr && t.due_date <= weekEnd);
    }

    const enriched = result.map((t) => ({
      ...t,
      lead: leads.find((l) => l.id === t.lead_id),
    }));

    return HttpResponse.json({ success: true, data: enriched });
  }),

  // PATCH /api/tasks/:id
  http.patch('/api/tasks/:id', async ({ params, request }) => {
    const { id } = params;
    const body = (await request.json()) as Partial<FollowUpTask>;
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) {
      return HttpResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    tasks[idx] = { ...tasks[idx], ...body, updated_at: new Date().toISOString() };
    return HttpResponse.json({ success: true, data: tasks[idx] });
  }),
];
