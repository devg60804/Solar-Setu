import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import { supabase, Lead } from '../lib/supabase';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'>('all');
  const [error, setError] = useState<string | null>(null);

  // Login with Supabase Auth
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    });
    if (result.error) {
      setError(String(result.error));
    } else {
      setIsLoggedIn(true);
      fetchLeads();
    }
  };

  // Fetch leads from Supabase
  const fetchLeads = async () => {
    try {
      // Mock: return sample leads if no real client configured
      const mockLeads: Lead[] = [
        {
          id: 'SS- A1B2C3',
          name: 'Test User',
          mobile: '+91 98765 43210',
          city: 'Jaipur',
          discom: 'JVVNL',
          monthly_bill: 2500,
          requirement: 'both',
          plan_type: 'subsidy-assisted',
          source: 'homes',
          status: 'new',
          subsidy_amount: 30000,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setLeads(statusFilter !== 'all' ? mockLeads.filter((l) => l.status === statusFilter) : mockLeads);
    } catch (err) {
      setError('Failed to fetch leads');
      setLeads([]);
    }
  };

  // Update lead status
  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    try {
      setLeads((prev) =>
        prev.map((lead) => {
          if (lead.id === leadId) {
            return { ...lead, status: newStatus } as Lead;
          }
          return lead;
        })
      );
    } catch (err) {
      setError('Failed to update status');
    }
  };

  // Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setLeads([]);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-alabaster px-6">
        <div className="max-w-md w-full bg-alabaster p-8 rounded-lg border">
          <h1 className="text-2xl font-bold text-teal mb-6">Admin Login</h1>
          {error && <p className="text-red-600 mb-4">{error}</p>}
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="email"
              id="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              id="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Button className="w-full">
              Login
            </Button>
          </form>
          <p className="text-sm text-mist mt-4">
            Email: ayush@solaris.in / dev@solaris.in
          </p>
        </div>
      </div>
    );
  }

  // Fetch leads on mount
  useEffect(() => {
    fetchLeads();
  }, [statusFilter]);

  return (
    <div className="min-h-screen bg-alabaster p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-teal mb-6">Admin Dashboard</h1>

        {/* Action bar */}
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => setStatusFilter('new')}
            className="mr-2"
          >
            New ({leads.filter((l) => l.status === 'new').length})
          </Button>
          <Button
            variant="outline"
            onClick={() => setStatusFilter('contacted')}
            className="mr-2"
          >
            Contacted ({leads.filter((l) => l.status === 'contacted').length})
          </Button>
          <Button
            variant="outline"
            onClick={() => setStatusFilter('qualified')}
            className="mr-2"
          >
            Qualified ({leads.filter((l) => l.status === 'qualified').length})
          </Button>
          <Button
            variant="outline"
            onClick={() => setStatusFilter('converted')}
            className="mr-2"
          >
            Converted ({leads.filter((l) => l.status === 'converted').length})
          </Button>
          <Button
            variant="outline"
            onClick={() => setStatusFilter('lost')}
            className="mr-2"
          >
            Lost ({leads.filter((l) => l.status === 'lost').length})
          </Button>
          <Button variant="ghost" onClick={handleLogout} className="ml-2">
            Logout
          </Button>
        </div>

        {/* Leads Table */}
        <div className="bg-alabaster rounded-lg border overflow-hidden">
          <div className="p-4 border-b border-mist/20">
            <span className="text-sm text-mist">Total Leads: {leads.length}</span>
            {error && (
              <span className="text-xs text-red-600 ml-4">Error: {error}</span>
            )}
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-mist/20 border-b">
                <th className="p-3 text-sm font-bold text-ink">Ref</th>
                <th className="p-3 text-sm font-bold text-ink">Date</th>
                <th className="p-3 text-sm font-bold text-ink">Name</th>
                <th className="p-3 text-sm font-bold text-ink">Mobile</th>
                <th className="p-3 text-sm font-bold text-ink">City</th>
                <th className="p-3 text-sm font-bold text-ink">Service</th>
                <th className="p-3 text-sm font-bold text-ink">Status</th>
                <th className="p-3 text-sm font-bold text-ink">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-6 text-center text-mist">
                    No leads found.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="border-b">
                    <td className="p-3 text-sm text-mist">
                      {lead.id}
                    </td>
                    <td className="p-3 text-sm text-mist">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-3 text-sm text-ink">{lead.name}</td>
                    <td className="p-3 text-sm text-mist">{lead.mobile}</td>
                    <td className="p-3 text-sm text-mist">{lead.city}</td>
                    <td className="p-3 text-sm text-mist">
                      {lead.source === 'homes' ? 'Homes (Subsidy)' : 'Business (EPC/Consulting)'}
                    </td>
                    <td className="p-3 text-sm">
                      <span
                        className={`p-1 rounded text-xs font-medium ${
                          lead.status === 'new'
                            ? 'text-teal-deep bg-teal-deep/10'
                            : lead.status === 'contacted'
                            ? 'text-teal bg-teal/10'
                            : lead.status === 'qualified'
                            ? 'text-green bg-green/10'
                            : lead.status === 'converted'
                            ? 'text-blue bg-blue/10'
                            : 'text-red bg-red/10'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs"
                        onClick={() => updateLeadStatus(lead.id, 'contacted')}>
                        Contact
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs ml-1"
                        onClick={() => updateLeadStatus(lead.id, 'qualified')}>
                        Qualify
                      </Button>
                      {lead.status !== 'converted' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs ml-1"
                          onClick={() => updateLeadStatus(lead.id, 'converted')}>
                          Convert
                        </Button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;