import React from 'react';
import {
  CallChatLinear, SquareAltArrowRightLinear, DocumentTextLinear,
  PhoneCallingLinear, MenuDotsLinear,
} from 'solar-icon-set';
import { Checkbox, Avatar, StatusBadge, AdmitChip, RiskBadge, CarePlanBadge, ActionIconBtn, ActionDivider } from './shared.jsx';
import { attemptOutcomeColor } from './constants.js';

const outreachColor = s =>
  s==='Successful'   ? '#059669' :
  s==='Unsuccessful' ? '#CF1322' :
  s==='Note'         ? '#D9A50B' :
  'var(--neutral-300)';

export default function PatientTableRow({
  patient: p,
  globalIdx,
  isChecked,
  isHovered,
  onToggleCheck,
  onHoverEnter,
  onHoverLeave,
  onOpenDrawer,
  tooltipHideRef,
  onShowBadgeTooltip,
  onHideBadgeTooltip,
  onOpenCallPopup,
  tooltipItems,
  CHECKBOX_W,
  MEMBER_W,
  ACTION_W,
}) {
  const checked = isChecked;
  const hovered = isHovered;
  const bg = checked ? 'var(--primary-50)' : hovered ? 'var(--primary-25)' : 'var(--neutral-0)';

  const baseTd = { height:52, verticalAlign:'middle', borderBottom:'0.5px solid var(--neutral-100)', fontSize:14, fontWeight:400, color:'var(--neutral-300)', padding:'0 12px', background:bg };
  const stickyTd = (left, right, borderRight, borderLeft) => ({
    ...baseTd,
    position:'sticky',
    left: left!=null ? left : undefined,
    right: right!=null ? right : undefined,
    zIndex: 2,
    boxShadow: borderRight ? '3px 0 6px -2px rgba(0,0,0,0.08)' : borderLeft ? '-3px 0 6px -2px rgba(0,0,0,0.08)' : undefined,
  });

  return (
    <tr
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
      className={hovered ? 'wl-action-show' : ''}
    >
      {/* ── Sticky left: checkbox ── */}
      <td style={{ ...stickyTd(0), width:CHECKBOX_W, padding:'0 10px' }}>
        <Checkbox checked={checked} onClick={() => onToggleCheck(globalIdx)} />
      </td>

      {/* ── Sticky left: Members ── */}
      <td style={{ ...stickyTd(CHECKBOX_W, undefined, undefined, undefined), width:MEMBER_W, boxShadow:'3px 0 6px -2px rgba(0,0,0,0.08)', padding:'0 12px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, minWidth:0 }}>
          <Avatar init={p.initials} size={28} scheme="patient" />
          <div style={{ display:'flex', flexDirection:'column', gap:1, minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, minWidth:0 }}>
              <span style={{ fontSize:14, fontWeight:500, color:'var(--neutral-500)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.name}</span>
              <span style={{ fontSize:12, fontWeight:400, color:'var(--neutral-300)', whiteSpace:'nowrap', flexShrink:0 }}>({p.gender} • {p.age})</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:4 }}>
              <span style={{ fontSize:12, color:'var(--neutral-300)' }}>{p.memberId}</span>
              <span style={{ fontSize:10, color:'var(--neutral-200)' }}>•</span>
              <span style={{ fontSize:12, color:'var(--neutral-300)' }}>{p.statusCode}</span>
            </div>
          </div>
        </div>
      </td>

      {/* ── Scrollable middle columns ── */}
      {/* Program Sub Status */}
      <td style={{ ...baseTd, width:160 }}><StatusBadge v={p.status} /></td>

      {/* Admit Class */}
      <td style={{ ...baseTd, width:120 }}>
        {p.admitClass === '-'
          ? <span style={{ fontSize:14, color:'var(--neutral-200)' }}>—</span>
          : p.admitClass === 'Inpatient'
          ? <span style={{ fontSize:14, color:'var(--neutral-300)' }}>Inpatient</span>
          : <AdmitChip v={p.admitClass} />}
      </td>

      {/* Next Action Due */}
      <td style={{ ...baseTd, width:150 }}>
        {p.nextActionDue === '-'
          ? <span style={{ fontSize:14, color:'var(--neutral-200)' }}>—</span>
          : <span
              style={{ fontSize:14, color:'var(--neutral-300)', cursor: p.nextActionCount != null ? 'default' : undefined }}
              onMouseEnter={p.nextActionCount != null ? (e => { clearTimeout(tooltipHideRef.current); const r = e.currentTarget.getBoundingClientRect(); onShowBadgeTooltip({ rect: { bottom: r.bottom, left: r.left }, label: p.nextActionDue, count: p.nextActionCount, date: p.nextActionDue, type: 'due', items: ((tooltipItems || {})[p.name] || {}).dueItems || [], patient: p }); }) : undefined}
              onMouseLeave={p.nextActionCount != null ? (() => { tooltipHideRef.current = setTimeout(() => onHideBadgeTooltip(), 150); }) : undefined}
            >{p.nextActionDue}</span>}
      </td>

      {/* Last Action Missed */}
      <td style={{ ...baseTd, width:150 }}>
        {p.lastActionMissed === '-'
          ? <span style={{ fontSize:14, color:'var(--neutral-200)' }}>—</span>
          : <span
              style={{ fontSize:14, color:'var(--neutral-300)', cursor: p.lastMissedCount != null ? 'default' : undefined }}
              onMouseEnter={p.lastMissedCount != null ? (e => { clearTimeout(tooltipHideRef.current); const r = e.currentTarget.getBoundingClientRect(); onShowBadgeTooltip({ rect: { bottom: r.bottom, left: r.left }, label: p.lastActionMissed, count: p.lastMissedCount, date: p.lastActionMissed, type: 'missed', items: ((tooltipItems || {})[p.name] || {}).missedItems || [], patient: p }); }) : undefined}
              onMouseLeave={p.lastMissedCount != null ? (() => { tooltipHideRef.current = setTimeout(() => onHideBadgeTooltip(), 150); }) : undefined}
            >{p.lastActionMissed}</span>}
      </td>

      {/* Last Outreach */}
      <td style={{ ...baseTd, width:180 }}>
        {p.lastOutreach ? (
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <CallChatLinear size={20} color={outreachColor(p.lastOutreach.status)} />
            <div style={{ display:'flex', flexDirection:'column', gap:3 }}>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                <span style={{ fontSize:12, fontWeight:400, color:outreachColor(p.lastOutreach.status) }}>{p.lastOutreach.status}</span>
                <span style={{ fontSize:11, color:'var(--neutral-300)' }}>{p.lastOutreach.date}</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:3 }}>
                {Array.from({length:3}).map((_,di) => {
                  const isLastColored = di === p.lastOutreach.dots.length - 1;
                  const dotColor = di < p.lastOutreach.dots.length
                    ? (isLastColored ? outreachColor(p.lastOutreach.status) : p.lastOutreach.dots[di])
                    : 'var(--neutral-150)';
                  return <div key={di} style={{ width:6, height:6, borderRadius:'50%', background:dotColor }} />;
                })}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <CallChatLinear size={20} color="var(--neutral-200)" />
            <span style={{ fontSize:14, color:'var(--neutral-200)' }}>—</span>
          </div>
        )}
      </td>

      {/* Assignee */}
      <td style={{ ...baseTd, width:200 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <Avatar init={p.assigneeInit} size={24} scheme="provider" />
          <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.assignee}</span>
        </div>
      </td>

      {/* Start Date */}
      <td style={{ ...baseTd, width:120 }}>{p.startDate}</td>

      {/* Last Admission */}
      <td style={{ ...baseTd, width:120 }}>{p.lastAdmission}</td>

      {/* LACE Acuity */}
      <td style={{ ...baseTd, width:100 }}>
        <span style={{ fontSize:14, fontWeight:400, color:'var(--neutral-300)' }}>{p.laceAcuity}</span>
      </td>

      {/* Readmission */}
      <td style={{ ...baseTd, width:100 }}>
        <span style={{ fontSize:14, color: p.readmission==='Yes' ? '#CF1322' : 'var(--neutral-300)' }}>{p.readmission}</span>
      </td>

      {/* Risk Level */}
      <td style={{ ...baseTd, width:120 }}>
        <span style={{ fontSize:14, fontWeight:400, color:'var(--neutral-300)' }}>{p.riskLevel}</span>
      </td>

      {/* Tasks */}
      <td style={{ ...baseTd, width:100 }}>
        <span style={{ fontSize:14, fontWeight:400, color:'var(--primary-300)' }}>{p.tasks} Tasks</span>
      </td>

      {/* Care Plan Status */}
      <td style={{ ...baseTd, width:128 }}>
        <span style={{ fontSize:14, fontWeight:400, color: p.carePlan==='Signed' ? '#389E0D' : 'var(--neutral-300)' }}>{p.carePlan}</span>
      </td>

      {/* ── Sticky right: Actions ── */}
      <td style={{ ...stickyTd(undefined, 0, undefined, true), width:ACTION_W, padding:'0 12px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:2 }}>
          <ActionIconBtn tooltip="Open Overview" size={24} onClick={() => onOpenDrawer(p)}>
            <SquareAltArrowRightLinear size={18} color="var(--neutral-300)" />
          </ActionIconBtn>
          <ActionDivider />
          <ActionIconBtn tooltip="View Program">
            <DocumentTextLinear size={18} color="var(--neutral-300)" />
          </ActionIconBtn>
          <ActionDivider />
          <ActionIconBtn tooltip="Call Patient" onClick={e => { e.stopPropagation(); const rect = e.currentTarget.getBoundingClientRect(); onOpenCallPopup(cp => cp ? null : { rect, patientName: p.name }); }}>
            <PhoneCallingLinear size={18} color="var(--neutral-300)" />
          </ActionIconBtn>
          <ActionDivider />
          <ActionIconBtn tooltip="More Options">
            <MenuDotsLinear size={18} color="var(--neutral-300)" />
          </ActionIconBtn>
        </div>
      </td>
    </tr>
  );
}
