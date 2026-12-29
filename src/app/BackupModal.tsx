import React, { useRef, useState } from 'react';
import { Download, HardDrive, Upload, X } from 'lucide-react';
import { createProgressBackupJson, restoreProgressBackupJson } from './backupProgress';

interface BackupModalProps {
  totalStars: number;
  coins: number;
  trackedWords: number;
  onClose: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  totalStars,
  coins,
  trackedWords,
  onClose,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleDownload = () => {
    const json = createProgressBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cubelingua-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('✅ 已下載備份檔！換手機時點下方匯入即可還原進度。');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = restoreProgressBackupJson(String(reader.result ?? ''));
      if (res.ok) {
        setStatusMsg(`✅ 成功還原 ${res.keysRestored} 項紀錄！2 秒後將自動重新整理套用...`);
        window.setTimeout(() => window.location.reload(), 1400);
      } else {
        setStatusMsg(`❌ ${res.error}`);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <HardDrive size={20} color="#38bdf8" />
            <h2 style={{ margin: 0, fontSize: '1.16rem' }}>學習進度備份與換機還原</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="關閉">
            <X size={16} />
          </button>
        </div>

        <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: 'var(--bg-inset)', fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <div>目前本機進度：⭐ <strong>{totalStars}</strong> · 🪙 <strong>{coins}</strong> · 🧠 已追蹤 <strong>{trackedWords}</strong> 個複習單字</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 4 }}>
            免費版免登入即可保留所有本機紀錄；更換裝置或清快取前可先匯出 JSON 備份檔。
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
          <button type="button" className="tab-btn active" style={{ flex: 1, justifyContent: 'center' }} onClick={handleDownload}>
            <Download size={16} /> 匯出進度 (.json)
          </button>
          <button type="button" className="tab-btn" style={{ flex: 1, justifyContent: 'center' }} onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> 匯入還原檔案
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        {statusMsg && (
          <div style={{ marginTop: 12, fontSize: '0.84rem', fontWeight: 700, color: statusMsg.startsWith('✅') ? '#4ade80' : '#f87171' }}>
            {statusMsg}
          </div>
        )}
      </div>
    </div>
  );
};
