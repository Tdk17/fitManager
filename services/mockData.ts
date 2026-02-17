
import { Student, Session, SessionStatus, Payment, PaymentStatus, Workout } from '../types';

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@example.com',
    plan: 'Premium Mensal',
    status: 'ACTIVE',
    phone: '11988887777',
    evolution: [
      { weight: 85, bodyFat: 22, date: '2023-10-01' },
      { weight: 83, bodyFat: 20, date: '2023-11-01' },
      { weight: 81, bodyFat: 18, date: '2023-12-01' },
    ],
    currentWorkoutId: 'w1'
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    email: 'maria@example.com',
    plan: 'Basic Trimestral',
    status: 'ACTIVE',
    phone: '11977776666',
    evolution: [
      { weight: 65, bodyFat: 25, date: '2023-10-15' },
      { weight: 64, bodyFat: 24, date: '2023-11-15' },
    ]
  },
  {
    id: '3',
    name: 'Carlos Santos',
    email: 'carlos@example.com',
    plan: 'Premium Anual',
    status: 'INACTIVE',
    phone: '11966665555',
    evolution: []
  }
];

export const mockSessions: Session[] = [
  { id: 's1', studentId: '1', studentName: 'João Silva', date: '2024-05-20', time: '08:00', status: SessionStatus.CONFIRMED, durationMinutes: 60 },
  { id: 's2', studentId: '2', studentName: 'Maria Oliveira', date: '2024-05-20', time: '09:30', status: SessionStatus.SCHEDULED, durationMinutes: 45 },
  { id: 's3', studentId: '1', studentName: 'João Silva', date: '2024-05-21', time: '08:00', status: SessionStatus.COMPLETED, durationMinutes: 60 },
  { id: 's4', studentId: '3', studentName: 'Carlos Santos', date: '2024-05-22', time: '18:00', status: SessionStatus.CANCELLED, durationMinutes: 60 },
];

export const mockPayments: Payment[] = [
  { id: 'p1', studentId: '1', studentName: 'João Silva', amount: 250, dueDate: '2024-05-10', status: PaymentStatus.PAID, paidDate: '2024-05-09' },
  { id: 'p2', studentId: '2', studentName: 'Maria Oliveira', amount: 180, dueDate: '2024-05-15', status: PaymentStatus.PENDING },
  { id: 'p3', studentId: '3', studentName: 'Carlos Santos', amount: 2200, dueDate: '2024-04-01', status: PaymentStatus.OVERDUE },
];

export const mockWorkouts: Workout[] = [
  {
    id: 'w1',
    name: 'Hipertrofia A (Peito/Tríceps)',
    exercises: [
      { id: 'e1', name: 'Supino Reto', sets: 4, reps: '10-12', rest: '60s', notes: 'Manter escápulas retraídas' },
      { id: 'e2', name: 'Crucifixo Inclinado', sets: 3, reps: '15', rest: '45s' },
      { id: 'e3', name: 'Tríceps Corda', sets: 4, reps: '12', rest: '45s' }
    ]
  }
];
