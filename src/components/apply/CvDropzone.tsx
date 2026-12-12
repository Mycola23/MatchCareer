import { Upload, X } from 'lucide-react';
import { useRef, type ChangeEvent, type DragEvent } from 'react';
import { CV_ACCEPTED_EXTENSIONS, CV_COPY } from '@/constants/application';
import { formatFileSize } from '@/utils/formatters';
import styles from './CvDropzone.module.css';

interface CvDropzoneProps {
  file: File | null;
  error?: string;
  onChange: (files: FileList | null) => void;
}

export function CvDropzone({ file, error, onChange }: CvDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSelect = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.files);

  // Без preventDefault браузер відкрив би перетягнутий файл і форма б зникла
  const handleDragOver = (event: DragEvent) => event.preventDefault();
  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    if (event.dataTransfer.files.length > 0) onChange(event.dataTransfer.files);
  };

  const remove = () => {
    // Очищаємо й сам input, щоб той самий файл можна було обрати знову
    if (inputRef.current) inputRef.current.value = '';
    onChange(null);
  };

  return (
    <div>
      <div
        className={`${styles.card} ${error ? styles.invalid : ''}`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <label className={styles.picker}>
          <Upload className={styles.icon} size={24} aria-hidden="true" />
          <span className={styles.title}>{CV_COPY.title}</span>
          <span className={styles.hint}>{CV_COPY.hint}</span>
          <input
            ref={inputRef}
            className={styles.input}
            type="file"
            accept={CV_ACCEPTED_EXTENSIONS.join(',')}
            onChange={handleSelect}
            aria-invalid={Boolean(error)}
          />
        </label>

        {file && (
          <div className={styles.file}>
            <span className={styles.fileName}>{file.name}</span>
            <span className={styles.fileSize}>{formatFileSize(file.size)}</span>
            <button type="button" className={styles.remove} onClick={remove} aria-label={CV_COPY.remove}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
