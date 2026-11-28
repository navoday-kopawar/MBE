import React, { useState } from 'react';
import {
  Building2,
  Plus,
  Edit2,
  Users,
  Check,
  X,
  Layers,
  ArrowUpDown,
  Shield,
} from 'lucide-react';
import { useWorkforce } from '../context/WorkforceContext';

export const Locations = () => {
  const { locations, locationGroups, addLocation, updateLocation } = useWorkforce();

  const [editingLoc, setEditingLoc] = useState(null); // { id, name, capacity }
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLocForm, setNewLocForm] = useState({
    name: '',
    groupId: locationGroups[0]?.id || 'grp-jr-fac',
    capacity: '',
  });

  const handleSaveEdit = async () => {
    if (!editingLoc || !editingLoc.name.trim()) return;
    await updateLocation(editingLoc.id, {
      name: editingLoc.name.trim(),
      capacity: editingLoc.capacity ? parseInt(editingLoc.capacity, 10) : null,
    });
    setEditingLoc(null);
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newLocForm.name.trim()) return;
    const selectedGroup = locationGroups.find((g) => g.id === newLocForm.groupId);
    await addLocation({
      name: newLocForm.name.trim(),
      groupId: newLocForm.groupId,
      groupName: selectedGroup?.name || 'General',
      capacity: newLocForm.capacity,
    });
    setNewLocForm({ name: '', groupId: locationGroups[0]?.id || 'grp-jr-fac', capacity: '' });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Top Header */}
      <div className="bg-white rounded-xl border border-[#D8E0EF] p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#002671] uppercase tracking-wider mb-1">
            <span>Workforce Management</span>
            <span>•</span>
            <span>22 Default Locations Across 7 Groups</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#17233D] tracking-tight">
            Working Locations & Grouped Blocks
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-0.5">
            Preserves grouped structures (e.g. Jr Block B, C, D and Sr B 9, 11, 14) matching the physical register.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#002671] text-white text-xs font-bold hover:bg-blue-900 transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Location</span>
        </button>
      </div>

      {/* Location Groups Grid */}
      <div className="space-y-6">
        {locationGroups.map((grp) => {
          const groupLocations = locations.filter((l) => l.groupId === grp.id);

          return (
            <div
              key={grp.id}
              className="bg-white rounded-xl border border-[#D8E0EF] shadow-xs overflow-hidden"
            >
              <div className="px-5 py-3.5 bg-[#FAFBFD] border-b border-[#D8E0EF] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#002671]" />
                  <h3 className="font-extrabold text-xs uppercase tracking-wider text-[#002671]">
                    {grp.name} ({groupLocations.length} locations)
                  </h3>
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {groupLocations.map((loc) => (
                  <div
                    key={loc.id}
                    className="p-3.5 rounded-lg border border-[#D8E0EF] bg-[#F8FAFC] flex flex-col justify-between hover:border-[#002671] transition-colors"
                  >
                    {editingLoc?.id === loc.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editingLoc.name}
                          onChange={(e) => setEditingLoc({ ...editingLoc, name: e.target.value })}
                          className="w-full px-2 py-1 text-xs border border-[#002671] rounded-sm font-semibold"
                          autoFocus
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            placeholder="Capacity"
                            value={editingLoc.capacity}
                            onChange={(e) => setEditingLoc({ ...editingLoc, capacity: e.target.value })}
                            className="w-24 px-2 py-1 text-xs border border-slate-300 rounded-sm"
                          />
                          <button
                            onClick={handleSaveEdit}
                            className="p-1 bg-emerald-600 text-white rounded-sm"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setEditingLoc(null)}
                            className="p-1 bg-slate-200 text-slate-700 rounded-sm"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] text-slate-400 block mb-0.5">
                            {loc.id}
                          </span>
                          <h4 className="font-bold text-sm text-[#17233D]">{loc.name}</h4>
                          {loc.capacity && (
                            <span className="text-[10px] text-[#667085] bg-white border border-[#D8E0EF] px-1.5 py-0.5 rounded-sm inline-block mt-1">
                              Max Capacity: {loc.capacity} staff
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() =>
                            setEditingLoc({
                              id: loc.id,
                              name: loc.name,
                              capacity: loc.capacity || '',
                            })
                          }
                          className="p-1.5 rounded-md hover:bg-white text-[#002671] border border-transparent hover:border-[#D8E0EF]"
                          title="Edit Location"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Location Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddSubmit}
            className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl border border-[#D8E0EF] space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#D8E0EF] pb-3">
              <h3 className="text-base font-bold text-[#17233D]">Add Working Location</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="text-xs font-bold text-[#17233D] block mb-1">
                Location Name
              </label>
              <input
                type="text"
                value={newLocForm.name}
                onChange={(e) => setNewLocForm({ ...newLocForm, name: e.target.value })}
                placeholder="e.g. Special Project Unit"
                className="w-full px-3 py-2 text-xs border border-[#D8E0EF] rounded-lg focus:outline-hidden focus:border-[#002671]"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#17233D] block mb-1">
                Category Group
              </label>
              <select
                value={newLocForm.groupId}
                onChange={(e) => setNewLocForm({ ...newLocForm, groupId: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-[#D8E0EF] rounded-lg focus:outline-hidden bg-white"
              >
                {locationGroups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#17233D] block mb-1">
                Optional Capacity Limit
              </label>
              <input
                type="number"
                value={newLocForm.capacity}
                onChange={(e) => setNewLocForm({ ...newLocForm, capacity: e.target.value })}
                placeholder="Leave blank for unlimited"
                className="w-full px-3 py-2 text-xs border border-[#D8E0EF] rounded-lg focus:outline-hidden"
              />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-lg border border-[#D8E0EF] text-xs font-bold text-[#667085] hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#002671] text-xs font-bold text-white hover:bg-blue-900 shadow-xs"
              >
                Save Location
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

