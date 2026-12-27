"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";

// ============ CONFIGURATION ============
// Replace with your deployed Google Apps Script web app URL after deployment
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwIiq716p6IsIem9wUcZsqHHYphdinA2DjVlp95qBs-MLXBB2fdi4Fy32LMhkM_R2Kl6A/exec";
// ServeTracker intake relay (server-side holder of the scoped intake:write key; the key
// itself never ships to the browser). RELAY_TOKEN is a shared secret that only authorizes
// the relay to accept submissions — it is NOT the ServeTracker API key.
const JLS_INTAKE_RELAY_URL = process.env.NEXT_PUBLIC_JLS_INTAKE_RELAY_URL || "https://sillyhippy.zo.space/api/service-request";
const JLS_RELAY_TOKEN = process.env.NEXT_PUBLIC_JLS_RELAY_TOKEN || "staging_relay_token";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAGxeSIUDEXIf6_RE";
// ========================================

const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB — aligned with ServeTracker SaaS sniff limit
const ALLOWED_EXTENSIONS = ["pdf", "jpg", "jpeg", "png"]; // DOC/DOCX dropped: SaaS rejects them

interface UploadFile {
  file: File;
  id: string;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  error?: string;
}

export function ServeRequestForm() {
  const [submissionStatus, setSubmissionStatus] = useState("idle"); // 'idle', 'submitting', 'success', 'partial', 'error'
  const [honeypot, setHoneypot] = useState(""); // Spam protection - should stay empty
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  // Stable idempotency key per form mount: minted once when the Footer mounts, reused
  // for every submit attempt from this form instance so double-clicks collapse to one
  // case server-side (relay durable store). A NEW key is minted after a successful
  // submit (next legit submission must be allowed through).
  const idemKeyRef = useRef(`web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);

  useEffect(() => {
    const w = window as unknown as { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id?: string) => void } };
    let widgetId: string | undefined;
    const mount = () => {
      if (!turnstileRef.current || !w.turnstile) return;
      turnstileRef.current.innerHTML = "";
      widgetId = w.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };
    if (w.turnstile) {
      mount();
    } else {
      const existing = document.querySelector('script[data-jls-turnstile="1"]') as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener("load", mount);
      } else {
        const s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async = true;
        s.dataset.jlsTurnstile = "1";
        s.onload = mount;
        document.head.appendChild(s);
      }
    }
    return () => {
      setTurnstileToken("");
      try {
        if (widgetId && w.turnstile) w.turnstile.remove(widgetId);
      } catch { /* ignore */ }
    };
  }, []);

  
  // File upload states
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [uploadMessage, setUploadMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);


  // File upload helper functions
  const validateFile = (file: File): string | null => {
    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return `File type .${ext} not allowed. Accepted: PDF, JPG, PNG`;
    }
    if (file.size > MAX_FILE_SIZE) {
      return `File exceeds 25MB limit`;
    }
    return null;
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const validFiles: UploadFile[] = [];
    
    Array.from(newFiles).forEach((file) => {
      const error = validateFile(file);
      if (error) {
        alert(`${file.name}: ${error}`);
        return;
      }
      
      // Check if file already exists
      const exists = uploadFiles.some(
        (f) => f.file.name === file.name && f.file.size === file.size
      );
      if (!exists) {
        validFiles.push({
          file,
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          progress: 0,
          status: "pending",
        });
      }
    });
    
    setUploadFiles((prev) => [...prev, ...validFiles]);
  }, [uploadFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  }, [addFiles]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(e.target.files);
      e.target.value = "";
    }
  };

  const removeUploadFile = (id: string) => {
    setUploadFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Upload files to Google Drive
  const uploadFilesToDrive = async (clientName: string, caseNumber: string, email: string, notes: string) => {
    if (uploadFiles.length === 0) return { success: true, message: "No files to upload" };
    
    // Spam check - if honeypot field is filled, silently reject
    if (honeypot) {
      console.log("Spam detected via honeypot");
      // Pretend success to not alert spammers
      setUploadStatus("success");
      setUploadMessage("Files uploaded successfully!");
      setUploadFiles([]);
      return { success: true, message: "Files uploaded" };
    }
    
    setUploadStatus("uploading");
    
    try {
      // Convert files to base64
      // ⚡ Bolt Optimization: Replace sequential for...of with Promise.all for concurrent file conversions
      const filesData = await Promise.all(
        uploadFiles.map(async (fileItem) => {
          const base64 = await fileToBase64(fileItem.file);
          return {
            name: fileItem.file.name,
            type: fileItem.file.type,
            data: base64,
          };
        })
      );
      
      const payload = JSON.stringify({
        clientName,
        caseNumber,
        email,
        notes,
        website: honeypot, // honeypot field - should be empty for real users
        files: filesData,
      });
      
      console.log("Sending upload request to Google Apps Script...");
      console.log("Payload size:", (payload.length / 1024 / 1024).toFixed(2), "MB");
      
      // Use fetch with specific settings for Google Apps Script
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        redirect: "follow",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: payload,
      });
      
      console.log("Response status:", response.status);
      const responseText = await response.text();
      console.log("Response text:", responseText);
      
      try {
        const result = JSON.parse(responseText);
        if (result.success) {
          setUploadStatus("success");
          setUploadMessage(`${filesData.length} file(s) uploaded successfully!`);
          setUploadFiles([]);
          return { success: true, message: result.message };
        } else {
          setUploadStatus("error");
          setUploadMessage(result.error || "Upload failed");
          return { success: false, error: result.error };
        }
      } catch {
        // If we can't parse JSON but got a response, might still be okay
        if (response.ok) {
          setUploadStatus("success");
          setUploadMessage(`${filesData.length} file(s) uploaded!`);
          setUploadFiles([]);
          return { success: true, message: "Files uploaded" };
        }
        throw new Error("Invalid response from server");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadStatus("error");
      setUploadMessage("Upload failed. Please email files to info@JustLegalSolutions.org");
      return { success: false, error: "Upload failed" };
    }
  };
  
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    
    // Convert FormData to a plain object for JSON
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });
    
    // Handle checkboxes explicitly - convert "on" to readable values
    const checkboxMappings: Record<string, string> = {
      'service_type_personal': 'Personal Service Required',
      'service_type_sub': 'Sub Service at Residence Allowed',
      'service_type_designee': 'Authorized Designee Allowed',
      'addr_type_home': 'Home Address',
      'addr_type_biz': 'Business Address',
      'addr_type_other': 'Other Address Type'
    };
    
    // Build readable checkbox selections
    const serviceTypes: string[] = [];
    const addressTypes: string[] = [];
    
    Object.keys(checkboxMappings).forEach(key => {
      if (data[key] === 'on') {
        if (key.startsWith('service_type_')) {
          serviceTypes.push(checkboxMappings[key]);
        } else if (key.startsWith('addr_type_')) {
          addressTypes.push(checkboxMappings[key]);
        }
        delete data[key]; // Remove the "on" value
      }
    });
    
    if (serviceTypes.length > 0) {
      data['service_requirements'] = serviceTypes.join(', ');
    }
    if (addressTypes.length > 0) {
      data['address_type'] = addressTypes.join(', ');
    }

    // Track ServeTracker case creation so the receipt can report it truthfully.
    // Release A hardening (2026-11-06): the intake relay call is AWAITED and its real
    // result gates the Thank-You. A stable per-mount idempotency key makes double-clicks
    // one case. Honeypot gates the ENTIRE submit (relay + Drive + email), not just uploads.
    let intakeResult: { caseCreated: boolean; caseId?: string; clientMatch?: string; documents?: { uploaded: number; total: number }; errors: string[] } | null = null;
    let driveOk = true;

    // Honeypot: any bot that filled the hidden field gets a fake success and NOTHING fires.
    if (honeypot) {
      console.log("Spam detected via honeypot — silently dropping submission");
      setSubmissionStatus("success");
      form.reset();
      return;
    }

    // Stable idempotency key per form mount: double-clicks reuse the SAME key, so the
    // relay's durable store collapses them into one case. Minted once per open form.
    const idemKey = idemKeyRef.current;

    try {
      // Intake relay FIRST and AWAITED (before the slow Drive upload) — the Thank-You
      // now depends on the case actually being created.
      try {
        const intakePayload: Record<string, string> = {};
        Object.keys(data).forEach(key => { intakePayload[key] = data[key]; });
        if (serviceTypes.length > 0) intakePayload['service_requirements'] = serviceTypes.join(', ');
        if (addressTypes.length > 0) intakePayload['address_type'] = addressTypes.join(', ');
        // Attach the same files the Drive upload uses (base64 data URLs). The relay
        // decodes them and uploads each into the ServeTracker case by its UUID.
        if (uploadFiles.length > 0) {
          try {
            const filesData = await Promise.all(
              uploadFiles.map(async (fileItem) => {
                const base64 = await fileToBase64(fileItem.file);
                return { name: fileItem.file.name, type: fileItem.file.type, data: base64 };
              })
            );
            intakePayload['_files'] = JSON.stringify(filesData);
          } catch (fileErr) {
            console.warn('Intake relay: file base64 build failed:', fileErr);
          }
        }
        intakePayload['_intake'] = 'true';
        intakePayload['_idem'] = idemKey;
        if (!turnstileToken) {
          setSubmissionStatus("error");
          return;
        }
        intakePayload['cf-turnstile-response'] = turnstileToken;
        const intakeResp = await fetch(JLS_INTAKE_RELAY_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': idemKey,
            'X-Relay-Token': JLS_RELAY_TOKEN,
            'CF-Turnstile-Response': turnstileToken,
          },
          body: JSON.stringify(intakePayload),
        });
        const j = await intakeResp.json().catch(() => null);
        if (j && typeof j.caseCreated === 'boolean') {
          intakeResult = {
            caseCreated: j.caseCreated,
            caseId: j.caseId,
            clientMatch: j.clientMatch,
            documents: j.documents,
            errors: Array.isArray(j.errors) ? j.errors : [],
          };
        } else if (intakeResp.status === 409) {
          intakeResult = { caseCreated: false, errors: ['duplicate-key'] };
        } else {
          intakeResult = { caseCreated: false, errors: [`relay-http-${intakeResp.status}`] };
        }
        if (!intakeResult.caseCreated) {
          console.warn('ServeTracker intake: case not created —', (intakeResult.errors || []).join('; '));
        }
      } catch (intakeErr) {
        console.warn('ServeTracker intake relay request failed:', intakeErr);
        intakeResult = { caseCreated: false, errors: ['relay-unreachable'] };
      }

      // Upload files to Google Drive if any files selected (AFTER the intake call; its
      // slowness can no longer starve the case creation, which already completed).
      if (uploadFiles.length > 0) {
        const clientName = data['firm_or_company_name'] || '';
        const caseNumber = data['case_number'] || '';
        const email = data['your_email_address'] || '';
        const notes = data['service_instructions'] || '';

        const driveResult = await uploadFilesToDrive(clientName, caseNumber, email, notes);
        driveOk = !!driveResult?.success;
      }

      // (SMS + ServeTracker intake both happen in the single space-route call above;
      //  a second notify fetch here would double-text Joe.)
      // NOTE (Release A): the browser-side createInvoice call is REMOVED. Invoicing is
      // server-side only, per the approved fee allowlist — an anonymous public form must
      // never be able to mint invoices. Zero auto-invoice until Joe signs the allowlist.

      console.log("Submitting form data:", JSON.stringify(data, null, 2));

      // Use FormSubmit's AJAX endpoint with JSON data — secondary audit email only;
      // its success no longer gates the Thank-You.
      const response = await fetch('https://formsubmit.co/ajax/info@JustLegalSolutions.org', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const responseText = await response.text();
      console.log("FormSubmit Response Status:", response.status);

      // ---- Truthful receipt (Release A): Thank-You only when the CASE was created ----
      if (intakeResult?.caseCreated) {
        const docInfo = intakeResult.documents;
        const docsOk = !docInfo || docInfo.total === 0 || docInfo.uploaded === docInfo.total;
        if (docsOk && driveOk) {
          setSubmissionStatus("success");
        } else {
          // Case exists but docs/Drive incomplete — tell the user honestly.
          setSubmissionStatus("partial");
        }
        // New idempotency key for the NEXT legitimate submission.
        idemKeyRef.current = `web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        form.reset();
      } else {
        // Case creation failed or relay unreachable — NEVER show Thank-You.
        setSubmissionStatus("error");
      }
    } catch (error) {
      console.error("An unexpected error occurred:", error);
      setSubmissionStatus("error");
    }
  };

  return (
    <div id="serve-request-form" className="ui-surface-card p-6 mb-8">
            {submissionStatus === 'success' ? (
                <div className="text-center py-10" role="alert">
                    <h3 className="text-2xl font-bold text-green-600 mb-2">Thank You!</h3>
                    <p className="text-gray-700">Your service request was submitted successfully. <strong className="text-blue-700 font-medium block mt-2">Please check your email for a confirmation receipt and a list of your uploaded documents.</strong></p>
                </div>
            ) : submissionStatus === 'partial' ? (
                <div className="text-center py-10" role="alert">
                    <h3 className="text-2xl font-bold text-amber-600 mb-2">Received — With a Note</h3>
                    <p className="text-gray-700">Your request was received and a job was created, but one or more of your documents may not have finished uploading. Please email your documents to info@JustLegalSolutions.org referencing your case number so nothing is missed.</p>
                </div>
            ) : submissionStatus === 'error' ? (
                <div className="text-center py-10" role="alert">
                    <h3 className="text-2xl font-bold text-red-600 mb-2">Something Went Wrong</h3>
                    <p className="text-gray-700">We couldn&apos;t submit your form. Please try again later or email us directly.</p>
                </div>
            ) : (
            <>
              <h3 className="text-2xl font-bold mb-4 text-center">Process Service E-Z Intake Information</h3>
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* FormSubmit Hidden Fields - included in JSON payload */}
                <input type="hidden" name="_subject" value="New Service Request from Website Form" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                
                {/* Honeypot spam protection - hidden from users, bots will fill it */}
                <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
                  <label htmlFor="website_url">Website</label>
                  <input 
                    type="text" 
                    id="website_url" 
                    name="website_url" 
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                
                {/* Service Type */}
                <fieldset className="border-0 p-0 m-0 min-w-0">
                  <legend className="block text-sm font-bold text-gray-700">Is Personal Service required instead of a designee or sub service? <span className="text-xs font-normal text-gray-500">(Select all that apply)</span></legend>
                  <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                    <div className="flex items-center"><input id="personal-service-opt" name="service_type_personal" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="personal-service-opt" className="ml-2 block text-sm text-gray-900">Personal Service</label></div>
                    <div className="flex items-center"><input id="sub-service-opt" name="service_type_sub" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="sub-service-opt" className="ml-2 block text-sm text-gray-900">Sub Service at a Residence Allowed</label></div>
                    <div className="flex items-center"><input id="designee-service-opt" name="service_type_designee" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="designee-service-opt" className="ml-2 block text-sm text-gray-900">Authorized Designee</label></div>
                  </div>
                </fieldset>

                <hr/>
              
                {/* New Service Type Section */}
                <fieldset className="border-0 p-0 m-0 min-w-0">
                  <legend className="block text-sm font-bold text-gray-700">Service Type</legend>
                  <div className="mt-2 space-y-4">
                      <div className="flex items-start"><div className="flex items-center h-5"><input id="service-standard" name="service_type" type="radio" value="Standard - $90" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /></div><div className="ml-3 text-sm"><label htmlFor="service-standard" className="font-medium text-gray-900">Standard Service <span className="text-xs italic text-gray-600">starting at</span> $90</label><p className="text-gray-500">Ideal for routine document delivery. First Service Attempt Within 5 Business Days (usually sooner)</p></div></div>
                      <div className="flex items-start"><div className="flex items-center h-5"><input id="service-rush" name="service_type" type="radio" value="Rush - $130" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /></div><div className="ml-3 text-sm"><label htmlFor="service-rush" className="font-medium text-gray-900">Rush Service <span className="text-xs italic text-gray-600">starting at</span> $130</label><p className="text-gray-500">For urgent demands that need immediate attention. A JLS Agent Will Attempt Service Within 72 Hours or Sooner based on availability</p></div></div>
                      <div className="flex items-start"><div className="flex items-center h-5"><input id="service-same-day" name="service_type" type="radio" value="Same Day - $180" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /></div><div className="ml-3 text-sm"><label htmlFor="service-same-day" className="font-medium text-gray-900">Same Day Service <span className="text-xs italic text-gray-600">starting at</span> $180</label><p className="text-gray-500">For urgent time-critical matters. A JLS Agent Will Attempt Service Within 24 Hours or Sooner based on availability</p></div></div>
                      <div className="flex items-start"><div className="flex items-center h-5"><input id="service-other" name="service_type" type="radio" value="Other" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /></div><div className="ml-3 text-sm flex-grow"><label htmlFor="service-other" className="font-medium text-gray-900">Other</label><input type="text" name="service_type_other_details" placeholder="Please specify" aria-label="Other service type details" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div></div>
                  </div>
                </fieldset>

                {/* Your Information Section */}
                <h3 className="text-lg font-semibold leading-6 text-gray-900 border-b pb-2">Your Information</h3>
                <div>
                  <label htmlFor="firm-name" className="block text-sm font-bold text-gray-700">Your Firm or Company Name (Your Name if Pro Se) <span className="text-red-500">*</span></label>
                  <input type="text" id="firm-name" name="firm_or_company_name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                </div>
                <fieldset className="border-0 p-0 m-0 min-w-0">
                   <legend className="block text-sm font-bold text-gray-700" id="your-address-label">Your Address</legend>
                   <input type="text" name="your_address_street" placeholder="Street Address" aria-label="Your street address" className="mt-1 mb-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <input type="text" name="your_address_city" placeholder="City" aria-label="Your city" className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                      <input type="text" name="your_address_state" placeholder="State/Region/Province" aria-label="Your state or region" className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                      <input type="text" name="your_address_zip" placeholder="Postal / Zip Code" aria-label="Your postal or zip code" className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                   </div>
                </fieldset>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label htmlFor="phone" className="block text-sm font-bold text-gray-700">Your Phone Number <span className="text-red-500">*</span></label><input type="tel" id="phone" name="your_phone_number" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="email" className="block text-sm font-bold text-gray-700">Your Email Address <span className="text-red-500">*</span></label><input type="email" id="email" name="your_email_address" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                </div>
                
                {/* Case Information Section */}
                <h3 className="text-lg font-semibold leading-6 text-gray-900 border-b pb-2">Case Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label htmlFor="case-number" className="block text-sm font-bold text-gray-700">Case Number <span className="text-xs font-normal text-gray-500">(optional — enter Pre-litigation if no case has been filed yet)</span></label><input type="text" id="case-number" name="case_number" placeholder="Leave blank or enter Pre-litigation" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="deadline" className="block text-sm font-bold text-gray-700">Deadline for Service</label><input type="date" id="deadline" name="service_deadline" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="court-date" className="block text-sm font-bold text-gray-700">Court Date (if any)</label><input type="date" id="court-date" name="court_date" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="court-state" className="block text-sm font-bold text-gray-700">Originating Court - State</label><input type="text" id="court-state" name="originating_court_state" placeholder="e.g. OK, CA, TX, or Federal" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div className="md:col-span-2">
                    <label htmlFor="court-name" className="block text-sm font-bold text-gray-700">Full Court Name / Heading <span className="text-xs font-normal text-gray-500">(as shown on documents)</span></label>
                    <input type="text" id="court-name" name="court_name" placeholder="e.g. In the District Court in and for Tulsa County, State of Oklahoma (or US District Court, Northern District of Oklahoma)" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                    <p className="mt-1 text-xs text-gray-500">Enter the exact court heading from your pleading, or fill in County &amp; Court Type below.</p>
                  </div>
                  <div><label htmlFor="court-county" className="block text-sm font-bold text-gray-700">County <span className="text-xs font-normal text-gray-500">(if applicable)</span></label><input type="text" id="court-county" name="county" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="court-type" className="block text-sm font-bold text-gray-700">Type of Court <span className="text-xs font-normal text-gray-500">(e.g. Circuit, District, Superior, Federal)</span></label><input type="text" id="court-type" name="type_of_court" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                </div>
                <div>
                  <label htmlFor="serving-for" className="block text-sm font-bold text-gray-700">We Are Serving This FOR/On Behalf of Plaintiff or Defendant</label>
                  <select id="serving-for" name="serving_for_plaintiff_or_defendant" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                      <option value="">-Select-</option><option value="Plaintiff/Petitioner">Plaintiff/Petitioner</option><option value="Defendant/Respondent">Defendant/Respondent</option><option value="Other">Other</option>
                  </select>
                </div>
                <div><label htmlFor="plaintiff" className="block text-sm font-bold text-gray-700">Plaintiff/ Petitioner <span className="text-red-500">*</span></label><input type="text" id="plaintiff" name="plaintiff_petitioner" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                <div><label htmlFor="defendant" className="block text-sm font-bold text-gray-700">Defendant/ Respondent <span className="text-red-500">*</span></label><input type="text" id="defendant" name="defendant_respondent" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>

                {/* Service Details Section */}
                <h3 className="text-lg font-semibold leading-6 text-gray-900 border-b pb-2">Service Details</h3>
                <div>
                    <label htmlFor="docs-to-be-served" className="block text-sm font-bold text-gray-700">List Documents to Be Served <span className="bg-yellow-200 px-1 rounded">As To Be Listed on Affidavit</span> <span className="text-xs font-normal text-gray-500">(separated by semi-colons)</span> <span className="text-red-500">*</span></label>
                    <textarea id="docs-to-be-served" name="documents_to_be_served" rows={3} required placeholder="e.g., Summons; Complaint; Notice of Hearing" aria-describedby="docs-to-be-served-help" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"></textarea>
                    <p id="docs-to-be-served-help" className="mt-1 text-xs text-gray-500">This information will be copied and pasted for the affidavit. Please list it accordingly.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label htmlFor="servee-name" className="block text-sm font-bold text-gray-700">Name of Individual or Business to Be Served <span className="text-red-500">*</span></label><input type="text" id="servee-name" name="name_of_servee" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="agent-name" className="block text-sm font-bold text-gray-700">Agent to Be Served / Title <span className="text-xs font-normal text-gray-500">(if serving a business)</span></label><input type="text" id="agent-name" name="agent_to_be_served" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="servee-phone" className="block text-sm font-bold text-gray-700">Servee Phone Number</label><input type="tel" id="servee-phone" name="servee_phone_number" placeholder="(555) 555-5555" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="servee-phone-2" className="block text-sm font-bold text-gray-700">Servee Secondary Phone <span className="text-xs font-normal text-gray-500">(optional)</span></label><input type="tel" id="servee-phone-2" name="servee_phone_secondary" placeholder="(555) 555-5555" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <div><label htmlFor="servee-email" className="block text-sm font-bold text-gray-700">Servee Email <span className="text-xs font-normal text-gray-500">(optional)</span></label><input type="email" id="servee-email" name="servee_email" placeholder="servee@example.com" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/></div>
                  <fieldset className="border-0 p-0 m-0 min-w-0">
                    <legend className="block text-sm font-bold text-gray-700">Type of Address</legend>
                    <div className="mt-3 flex items-center gap-6">
                      <div className="flex items-center"><input id="addr-home" name="address_type" type="radio" value="Home" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="addr-home" className="ml-2 block text-sm text-gray-900">Home</label></div>
                      <div className="flex items-center"><input id="addr-biz" name="address_type" type="radio" value="Business" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="addr-biz" className="ml-2 block text-sm text-gray-900">Business</label></div>
                      <div className="flex items-center"><input id="addr-other" name="address_type" type="radio" value="Other" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="addr-other" className="ml-2 block text-sm text-gray-900">Other</label></div>
                    </div>
                  </fieldset>
                </div>
                <fieldset className="border-0 p-0 m-0 min-w-0">
                  <legend className="block text-sm font-bold text-gray-700">Service Address <span className="text-red-500">*</span></legend>
                  <input type="text" name="service_address_street" placeholder="Street Address" required aria-label="Service street address" className="mt-1 mb-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                  <input type="text" name="service_address_line2" placeholder="Address Line 2 (Apt, Suite, etc.)" aria-label="Service address line 2" className="mb-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                    <input type="text" name="service_address_city" placeholder="City" required aria-label="Service city" className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                    <input type="text" name="service_address_state" placeholder="State/Region/Province" required aria-label="Service state or region" className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                    <input type="text" name="service_address_zip" placeholder="Postal / Zip Code" required aria-label="Service postal or zip code" className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"/>
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="instructions" className="block text-sm font-bold text-gray-700">Service Instructions / Notes <span className="text-xs font-normal text-gray-500">(optional — do not attach files, enter instructions here)</span></label>
                  <textarea id="instructions" name="service_instructions" rows={3} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"></textarea>
                </div>
                <fieldset className="border-0 p-0 m-0 min-w-0">
                  <legend className="block text-sm font-bold text-gray-700">Will the servee be cooperative to be served if we were to contact them in advance of service?</legend>
                  <div className="mt-2 flex items-center gap-6">
                      <div className="flex items-center"><input id="cooperative-yes" name="is_servee_cooperative" type="radio" value="Yes" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="cooperative-yes" className="ml-2 block text-sm text-gray-900">Yes</label></div>
                      <div className="flex items-center"><input id="cooperative-no" name="is_servee_cooperative" type="radio" value="No" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="cooperative-no" className="ml-2 block text-sm text-gray-900">No</label></div>
                      <div className="flex items-center"><input id="cooperative-unknown" name="is_servee_cooperative" type="radio" value="Unknown" className="h-4 w-4 text-blue-600 border-gray-300 focus-visible:ring-2 focus-visible:ring-blue-500" /><label htmlFor="cooperative-unknown" className="ml-2 block text-sm text-gray-900">Unknown</label></div>
                  </div>
                </fieldset>

                {/* Submit Documents Section - Drag & Drop Upload */}
                <h3 className="text-lg font-semibold leading-6 text-gray-900 border-b pb-2">Submit Documents</h3>
                
                {/* Drop Zone */}
                <button
                  type="button"
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload documents - drag and drop files here or click to browse"
                  aria-describedby="upload-help-text"
                  className={`w-full border-3 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                    isDragging
                      ? "border-blue-500 bg-blue-100 scale-[1.01]"
                      : "border-gray-300 bg-blue-50 hover:border-blue-400 hover:bg-blue-100"
                  }`}
                >
                  <svg
                    className={`w-10 h-10 mx-auto mb-2 transition-colors ${
                      isDragging ? "text-blue-600" : "text-blue-400"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <span className="block text-gray-700 font-semibold" aria-hidden="true">Drag & drop files here</span>
                  <span className="block text-gray-500 text-sm" aria-hidden="true">or click to browse</span>
                  <span className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors" aria-hidden="true">
                    Browse Files
                  </span>
                  <span id="upload-help-text" className="block text-xs text-gray-500 mt-2">
                    Accepted: PDF, JPG, PNG • Max 25MB per file
                  </span>
                </button>
                <p className="text-xs text-gray-500 mt-3 text-center">
                  Or email documents via <Link href="/contact" className="text-blue-600 hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm">the contact page</Link> (info@JustLegalSolutions.org)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleFileSelect}
                  className="hidden"
                  aria-label="Select files to upload"
                />

                {/* File List */}
                {uploadFiles.length > 0 && (
                  <div className="space-y-2 mt-4">
                    <p className="text-sm font-semibold text-gray-700">{uploadFiles.length} file(s) selected:</p>
                    {uploadFiles.map((fileItem) => (
                      <div
                        key={fileItem.id}
                        className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 shadow-sm"
                      >
                        <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {fileItem.file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatBytes(fileItem.file.size)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeUploadFile(fileItem.id); }}
                          className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                          aria-label={`Remove file ${fileItem.file.name}`}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload Status Messages */}
                {uploadStatus === "success" && (
                  <div className="bg-green-50 border border-green-200 text-green-800 p-3 rounded-md text-center" role="alert">
                    <strong>✅ Files uploaded successfully!</strong>
                    <p className="text-sm">{uploadMessage}</p>
                  </div>
                )}
                {uploadStatus === "error" && (
                  <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded-md text-center" role="alert">
                    <strong>❌ Upload failed</strong>
                    <p className="text-sm">{uploadMessage}</p>
                  </div>
                )}

                <p className="text-xs text-gray-500 text-center">
                  Files will be securely uploaded to our system. You&apos;ll receive a confirmation email.
                </p>

                <div ref={turnstileRef} className="my-4 flex justify-center min-h-[65px]" aria-label="Bot check" />
                <button 
                  type="submit" 
                  disabled={submissionStatus === 'submitting'}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 disabled:bg-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  {submissionStatus === 'submitting' ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : 'Submit Your Job'}
                </button>
              </form>
            </>
            )}
    </div>
  );
}

export default ServeRequestForm;
