import {
  ChangeEvent,
  DragEvent,
  FormEvent,
  RefObject,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AlertCircle,
  Camera,
  HelpCircle,
  ImagePlus,
  Info,
  Loader2,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import type { WasteCategoryId } from '../data/wasteData';
import {
  ClassifyClientError,
  identifyWasteImageWithAI,
  type ImageIdentifyResponse,
} from '../services/classifyService';
import { ClassificationCard } from './ClassificationCard';
import {
  isItemFavourited,
  type FavouriteEntry,
  type SavedItemInput,
} from '../services/storageService';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);
const ALLOWED_EXTENSIONS = new Map<string, string>([
  ['jpg', 'image/jpeg'],
  ['jpeg', 'image/jpeg'],
  ['png', 'image/png'],
  ['webp', 'image/webp'],
]);

function resolveValidatedMimeType(file: File): string | null {
  const normalizedType = file.type.trim().toLowerCase();
  if (normalizedType) {
    if (!ALLOWED_MIME_TYPES.has(normalizedType)) {
      return null;
    }
    return normalizedType === 'image/jpg' ? 'image/jpeg' : normalizedType;
  }

  // Fallback for browsers that leave file.type empty on drag-and-drop
  const parts = file.name.toLowerCase().split('.');
  const ext = parts.length > 1 ? parts[parts.length - 1] : '';
  return ALLOWED_EXTENSIONS.get(ext) ?? null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => {
      reject(new Error('Could not read the selected image file.'));
    };
    reader.readAsDataURL(file);
  });
}

interface ImageIdentifierSectionProps {
  onOpenCategory: (category: WasteCategoryId) => void;
  onFocusManualSearch: () => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
  favourites?: FavouriteEntry[];
  onToggleFavourite?: (item: SavedItemInput) => void;
}

export function ImageIdentifierSection({
  onOpenCategory,
  onFocusManualSearch,
  fileInputRef,
  favourites = [],
  onToggleFavourite,
}: ImageIdentifierSectionProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validatedMimeType, setValidatedMimeType] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ImageIdentifyResponse | null>(null);
  const [hiddenItemIndices, setHiddenItemIndices] = useState<number[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [confirmationNote, setConfirmationNote] = useState('');

  const abortControllerRef = useRef<AbortController | null>(null);
  const resultAreaRef = useRef<HTMLDivElement | null>(null);

  // Clean up preview object URLs whenever previewUrl changes or on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Abort any in-flight request when unmounting
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const cancelInFlightRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  const resetResults = () => {
    setResult(null);
    setHiddenItemIndices([]);
    setApiError(null);
    setConfirmationNote('');
  };

  const handleSelectedFile = (file: File | undefined | null) => {
    if (!file) return;

    const mimeType = resolveValidatedMimeType(file);
    if (!mimeType) {
      setValidationError(
        'Please upload a JPG, JPEG, PNG, or WEBP image file.'
      );
      return;
    }

    if (file.size <= 0) {
      setValidationError('That file appears to be empty. Please choose another image.');
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setValidationError(
        `This image is ${formatFileSize(file.size)}. Please choose an image that is 5 MB or smaller.`
      );
      return;
    }

    cancelInFlightRequest();
    setIsAnalyzing(false);
    setValidationError(null);
    resetResults();

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setValidatedMimeType(mimeType);
    setPreviewUrl(objectUrl);
  };

  const handleFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset input value so re-selecting the same file triggers onChange
    event.target.value = '';
    handleSelectedFile(file);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    const droppedFiles = event.dataTransfer.files;
    if (!droppedFiles || droppedFiles.length === 0) return;

    if (droppedFiles.length > 1) {
      setValidationError(
        'Please upload one photo at a time. You can include multiple waste items in a single photo.'
      );
      return;
    }

    handleSelectedFile(droppedFiles[0]);
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    cancelInFlightRequest();
    setIsAnalyzing(false);
    setSelectedFile(null);
    setValidatedMimeType(null);
    setPreviewUrl(null);
    setValidationError(null);
    resetResults();
  };

  const runIdentification = async (userNote?: string) => {
    if (!selectedFile || !validatedMimeType) return;

    cancelInFlightRequest();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsAnalyzing(true);
    setApiError(null);
    setValidationError(null);
    setHiddenItemIndices([]);
    setResult(null);

    // Smoothly scroll results area into view
    requestAnimationFrame(() => {
      resultAreaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    try {
      const base64Data = await readFileAsBase64(selectedFile);
      if (controller.signal.aborted) return;

      const response = await identifyWasteImageWithAI(base64Data, validatedMimeType, {
        userNote,
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;

      setResult(response);
      setConfirmationNote('');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      const message =
        err instanceof ClassifyClientError
          ? err.message
          : 'We could not analyze that image right now. Please try again or enter the item name manually.';
      setApiError(message);
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setIsAnalyzing(false);
      }
    }
  };

  const handleConfirmationSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = confirmationNote.trim();
    if (!trimmed) return;
    runIdentification(trimmed);
  };

  const handleDismissIdentifiedItem = (itemIndex: number) => {
    if (result?.status !== 'identified') return;
    const nextHidden = [...hiddenItemIndices, itemIndex];
    if (nextHidden.length >= result.items.length) {
      handleRemoveImage();
    } else {
      setHiddenItemIndices(nextHidden);
    }
  };

  const visibleIdentifiedItems =
    result?.status === 'identified'
      ? result.items
          .map((item, originalIndex) => ({ item, originalIndex }))
          .filter(({ originalIndex }) => !hiddenItemIndices.includes(originalIndex))
      : [];

  return (
    <section
      id="identify-waste-image"
      className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24"
      aria-labelledby="image-identifier-heading"
    >
      {/* Hidden shared file input (also triggered by hero Upload Image button) */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={handleFileInputChange}
        className="sr-only"
        aria-label="Upload a waste item image"
      />

      <div className="bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 lg:p-10 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
              <Camera className="w-4 h-4" aria-hidden="true" />
              Photo Recognition
            </p>
            <h2
              id="image-identifier-heading"
              className="text-2xl sm:text-[2rem] font-bold tracking-tight text-[#162B20]"
            >
              Identify Waste from Image
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4F6357]">
              Upload or drop a photo of an everyday waste item—or several items
              together—to get category matching and step-by-step disposal guidance
              across all five BinWise waste streams.
            </p>
          </div>

          <p className="text-xs text-[#4F6357] inline-flex items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#1F6E4A] shrink-0" aria-hidden="true" />
            Photos are analyzed privately and never stored
          </p>
        </div>

        {/* Upload Dropzone OR Image Preview */}
        {!selectedFile || !previewUrl ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-3xl border-2 border-dashed transition-colors p-8 sm:p-10 text-center flex flex-col items-center justify-center gap-4 ${
              isDragging
                ? 'border-[#1F6E4A] bg-[#EAF5EE]'
                : 'border-[#C7D3C5] bg-[#FAF8F2] hover:border-[#1F6E4A]/70 hover:bg-[#F3F6F0]'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                isDragging
                  ? 'bg-[#1F6E4A] text-white'
                  : 'bg-[#EDF3EC] text-[#1F6E4A]'
              }`}
              aria-hidden="true"
            >
              <Camera className="w-7 h-7" strokeWidth={1.9} />
            </div>

            <div className="space-y-1.5 max-w-md">
              <p className="text-base sm:text-lg font-semibold text-[#162B20]">
                {isDragging
                  ? 'Drop your image here to preview'
                  : 'Drag and drop a waste photo here'}
              </p>
              <p className="text-sm text-[#4F6357]">
                Supports JPG, JPEG, PNG, and WEBP images up to 5 MB.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={openFilePicker}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] active:scale-[0.99] text-white text-sm font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                Upload Image
              </button>

              <button
                type="button"
                onClick={onFocusManualSearch}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-[#162B20] text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
              >
                <Search className="w-4 h-4 text-[#4F6357]" aria-hidden="true" />
                Type item name instead
              </button>
            </div>
          </div>
        ) : (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`rounded-3xl border p-4 sm:p-6 transition-colors ${
              isDragging
                ? 'border-[#1F6E4A] bg-[#EAF5EE]'
                : 'border-[#D4E2D3] bg-[#FAF8F2]'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Image Preview Frame */}
              <div className="md:col-span-5">
                <div className="relative rounded-2xl overflow-hidden bg-white border border-[#DDE3D8] aspect-[4/3] flex items-center justify-center">
                  <img
                    src={previewUrl}
                    alt={`Selected waste photo preview: ${selectedFile.name}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Preview Metadata & Controls */}
              <div className="md:col-span-7 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#1F6E4A]">Image ready</p>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#162B20] break-all">
                    {selectedFile.name}
                  </h3>
                  <p className="text-xs text-[#4F6357] font-mono tabular-nums">
                    {(validatedMimeType || selectedFile.type).replace('image/', '').toUpperCase()}
                    {' · '}
                    {formatFileSize(selectedFile.size)}
                  </p>
                  <p className="text-sm text-[#4F6357] leading-relaxed pt-1">
                    Make sure the item is well lit and clearly visible. If multiple
                    waste items appear together, BinWise will try to list and sort
                    each one separately.
                  </p>
                </div>

                {/* Primary & Management Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => runIdentification()}
                    disabled={isAnalyzing}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] disabled:opacity-75 active:scale-[0.99] text-white text-sm font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin motion-reduce:animate-none"
                          aria-hidden="true"
                        />
                        Identifying...
                      </>
                    ) : (
                      <>
                        <Camera className="w-4 h-4" aria-hidden="true" />
                        Identify Waste
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={openFilePicker}
                    disabled={isAnalyzing}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] disabled:opacity-60 text-[#162B20] text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
                  >
                    <ImagePlus className="w-4 h-4" aria-hidden="true" />
                    Replace Image
                  </button>

                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#E7BDB5] hover:bg-[#FCECE9] text-[#8E2A1B] text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B3322]"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Inline Validation Error */}
        {validationError && (
          <div
            role="alert"
            className="animate-settle rounded-2xl bg-[#FCECE9] border border-[#E7BDB5] p-4 flex items-start gap-3"
          >
            <AlertCircle
              className="w-5 h-5 text-[#8E2A1B] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-sm text-[#4A1B14] leading-relaxed">{validationError}</p>
          </div>
        )}

        {/* Honest Estimation Note */}
        <p className="text-xs text-[#617368] flex items-start gap-2 leading-relaxed">
          <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#4F6357]" aria-hidden="true" />
          <span>
            Image identification provides an AI-assisted estimate based on visible
            details and is not always 100% accurate. Hidden materials, coatings, or
            food contamination can change how an item should be sorted.
          </span>
        </p>
      </div>

      {/* Results Area */}
      <div ref={resultAreaRef} className="mt-6 space-y-5 scroll-mt-24">
        {/* Loading State */}
        {isAnalyzing && (
          <div
            className="animate-settle bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8"
            role="status"
            aria-live="polite"
            aria-label="Analyzing uploaded waste image"
          >
            <div className="flex items-center gap-4 pb-6 border-b border-[#EAECE4]">
              <div className="w-12 h-12 rounded-2xl bg-[#EAF5EE] text-[#1F6E4A] flex items-center justify-center shrink-0">
                <Loader2
                  className="w-6 h-6 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1F6E4A]">
                  Inspecting photo with Gemini AI
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-[#162B20]">
                  Identifying visible waste items...
                </h3>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4" aria-hidden="true">
              <div className="h-24 rounded-2xl bg-[#EDF3EC] animate-pulse motion-reduce:animate-none" />
              <div className="h-24 rounded-2xl bg-[#F2F0E6] animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        )}

        {/* API Error State */}
        {!isAnalyzing && apiError && (
          <div
            role="alert"
            className="animate-settle bg-white rounded-3xl border border-[#E7BDB5] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-2xl bg-[#FCECE9] text-[#8E2A1B] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-[#162B20]">
                  Couldn&apos;t identify this image
                </h3>
                <p className="text-sm text-[#4F6357] leading-relaxed max-w-xl">
                  {apiError}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => runIdentification()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Try Again
              </button>
              <button
                type="button"
                onClick={onFocusManualSearch}
                className="px-4 py-2.5 rounded-xl border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-medium text-[#162B20] transition-colors whitespace-nowrap"
              >
                Enter manually
              </button>
            </div>
          </div>
        )}

        {/* Unclear Image State */}
        {!isAnalyzing && !apiError && result?.status === 'unclear' && (
          <article className="animate-settle bg-white rounded-3xl border border-[#E9D2B0] p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-2xl bg-[#FBF1E3] text-[#8C510E] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#8C510E]">
                  Couldn&apos;t clearly identify the waste item
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#162B20]">
                  Please upload a clearer photo or search by name
                </h3>
                <p className="text-sm sm:text-[15px] text-[#3F5347] leading-relaxed">
                  {result.reason}
                </p>
              </div>
            </div>

            {result.suggestions.length > 0 && (
              <div className="rounded-2xl bg-[#FAF8F2] border border-[#EAECE4] p-4 sm:p-5 space-y-2">
                <p className="text-xs font-semibold text-[#162B20]">
                  Tips for a better photo
                </p>
                <ul className="space-y-1.5 text-sm text-[#4F6357]">
                  {result.suggestions.map((tip, index) => (
                    <li key={`tip-${index}`} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1F6E4A] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={openFilePicker}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                Upload a clearer image
              </button>
              <button
                type="button"
                onClick={onFocusManualSearch}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#CDD7CA] hover:border-[#1F6E4A] text-[#162B20] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                Enter item name manually
              </button>
            </div>
          </article>
        )}

        {/* Ambiguous Image — Needs User Confirmation */}
        {!isAnalyzing && !apiError && result?.status === 'needs_confirmation' && (
          <article className="animate-settle bg-white rounded-3xl border border-[#E9D2B0] p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-2xl bg-[#FBF1E3] text-[#8C510E] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#8C510E]">
                  Please confirm before sorting
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#162B20]">
                  We spotted something that needs a quick check
                </h3>
                <p className="text-sm text-[#4F6357] leading-relaxed">
                  {result.sceneSummary}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FBF1E3]/60 border border-[#E9D2B0] p-4 sm:p-5">
              <p className="text-[15px] font-medium text-[#162B20] leading-relaxed">
                {result.confirmationQuestion}
              </p>
            </div>

            {result.possibleItems.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#617368]">
                  Tap the option that matches your item:
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.possibleItems.map((option) => (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnalyzing}
                      onClick={() => runIdentification(option)}
                      className="px-4 py-2 rounded-xl bg-[#EDF3EC] hover:bg-[#DDE9DE] text-[#162B20] text-sm font-medium transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A]"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form
              onSubmit={handleConfirmationSubmit}
              className="flex flex-col sm:flex-row gap-2.5 pt-1"
            >
              <input
                type="text"
                value={confirmationNote}
                onChange={(e) => setConfirmationNote(e.target.value)}
                placeholder="Confirm material, cleanliness, or what the item is..."
                aria-label="Confirm details about the uploaded waste item"
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#CDD7CA] focus:border-[#1F6E4A] focus:ring-4 focus:ring-[#1F6E4A]/10 text-sm text-[#162B20] placeholder:text-[#6E8075] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isAnalyzing || !confirmationNote.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] disabled:opacity-50 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Confirm &amp; Classify
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#EAECE4]">
              <button
                type="button"
                onClick={openFilePicker}
                className="text-sm font-medium text-[#1F6E4A] hover:underline underline-offset-4"
              >
                Upload a clearer image
              </button>
              <button
                type="button"
                onClick={onFocusManualSearch}
                className="text-sm font-medium text-[#4F6357] hover:text-[#162B20] hover:underline underline-offset-4"
              >
                Enter item name manually
              </button>
            </div>
          </article>
        )}

        {/* Identified Items (Single or Multiple) */}
        {!isAnalyzing && !apiError && result?.status === 'identified' && (
          <div className="animate-settle space-y-6">
            {/* Summary Banner */}
            <div className="bg-[#EDF3EC] rounded-3xl border border-[#D4E2D3] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs font-semibold text-[#1F6E4A] font-mono tabular-nums">
                  {result.items.length}{' '}
                  {result.items.length === 1 ? 'item identified' : 'items identified separately'}
                </p>
                <p className="text-[15px] text-[#162B20] leading-relaxed">
                  {result.sceneSummary}
                </p>
                <p className="text-xs text-[#3F5347] leading-relaxed">
                  {result.accuracyNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={openFilePicker}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#C6D5C4] hover:border-[#1F6E4A] text-[#162B20] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <ImagePlus className="w-4 h-4" aria-hidden="true" />
                  New Photo
                </button>
                <button
                  type="button"
                  onClick={onFocusManualSearch}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#C6D5C4] hover:border-[#1F6E4A] text-[#162B20] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  Search Manually
                </button>
              </div>
            </div>

            {/* Quick Jump Links for Multiple Items */}
            {visibleIdentifiedItems.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-[#4F6357] font-medium mr-1">Jump to item:</span>
                {visibleIdentifiedItems.map(({ item, originalIndex }, displayIdx) => (
                  <a
                    key={`jump-${originalIndex}-${item.itemName}`}
                    href={`#image-item-${originalIndex}`}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-[#DDE3D8] hover:border-[#1F6E4A] text-[#162B20] font-medium transition-colors whitespace-nowrap"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#1F6E4A] mr-1.5">
                      {displayIdx + 1}
                    </span>
                    {item.itemName}
                  </a>
                ))}
              </div>
            )}

            {/* Separate ClassificationCard per Identified Item */}
            <div className="space-y-8">
              {visibleIdentifiedItems.map(({ item, originalIndex }, displayIdx) => (
                <div
                  key={`identified-${originalIndex}-${item.itemName}`}
                  id={`image-item-${originalIndex}`}
                  className="space-y-2.5 scroll-mt-24"
                >
                  {result.items.length > 1 && (
                    <p className="text-xs font-semibold text-[#4F6357] font-mono tabular-nums px-1">
                      Item {displayIdx + 1} of {visibleIdentifiedItems.length}
                    </p>
                  )}
                  <ClassificationCard
                    result={item}
                    onClose={() => handleDismissIdentifiedItem(originalIndex)}
                    onSearchAgain={() => runIdentification()}
                    onExploreCategory={onOpenCategory}
                    isFavourite={isItemFavourited(favourites, item.itemName)}
                    onToggleFavourite={onToggleFavourite}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
