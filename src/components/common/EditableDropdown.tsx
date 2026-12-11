import React, { useEffect, useState } from 'react';
import {
  addDropdownOption,
  DROPDOWN_OPTIONS_EVENT,
  getDropdownField,
  type DropdownFieldConfig,
} from '../../data/dropdownOptionsData.ts';

const ADD_NEW_SENTINEL = '__serva_add_more_option__';

export function useDropdownField(fieldId: string): DropdownFieldConfig {
  const [field, setField] = useState<DropdownFieldConfig>(() => getDropdownField(fieldId));

  useEffect(() => {
    const sync = () => setField(getDropdownField(fieldId));
    window.addEventListener(DROPDOWN_OPTIONS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(DROPDOWN_OPTIONS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [fieldId]);

  return field;
}

interface EditableDropdownProps {
  fieldId?: string;
  id?: string;
  ariaLabel?: string;
  value: string;
  onChange: (value: string) => void;
  options?: string[];
  onAddOption?: (newValue: string) => void;
  className?: string;
  allowAddMore?: boolean;
  addMoreLabel?: string;
}

export function EditableDropdown({
  fieldId,
  id,
  ariaLabel,
  value,
  onChange,
  options: propOptions,
  onAddOption,
  className = 'w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white',
  allowAddMore = true,
  addMoreLabel = '+ Add more option...',
}: EditableDropdownProps) {
  const storedField = useDropdownField(fieldId || '');
  const resolvedOptions = propOptions ?? storedField.options;

  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextVal = e.target.value;
    if (nextVal === ADD_NEW_SENTINEL) {
      setAdding(true);
      setDraft('');
      return;
    }
    onChange(nextVal);
  };

  const handleConfirmAdd = () => {
    const clean = draft.trim();
    if (!clean) {
      setAdding(false);
      return;
    }
    if (fieldId) {
      addDropdownOption(fieldId, clean);
    }
    if (onAddOption) {
      onAddOption(clean);
    }
    onChange(clean);
    setDraft('');
    setAdding(false);
  };

  return (
    <div className="space-y-2">
      <select
        id={id}
        aria-label={ariaLabel}
        value={resolvedOptions.includes(value) ? value : resolvedOptions[0] ?? value}
        onChange={handleSelectChange}
        className={className}
      >
        {resolvedOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
        {!resolvedOptions.includes(value) && value && (
          <option value={value}>{value}</option>
        )}
        {allowAddMore && <option value={ADD_NEW_SENTINEL}>{addMoreLabel}</option>}
      </select>

      {adding && (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleConfirmAdd();
              }
            }}
            placeholder="Type new option to add..."
            className="flex-1 min-h-[38px] px-3 rounded-xl border border-[#0B5FD9] text-xs bg-white focus:outline-none"
            autoFocus
          />
          <button
            type="button"
            onClick={handleConfirmAdd}
            className="px-3 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-bold cursor-pointer shrink-0"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => setAdding(false)}
            className="px-2.5 py-2 rounded-xl border border-[#DCE7F9] text-xs font-semibold text-[#5B6B8C] cursor-pointer shrink-0"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
