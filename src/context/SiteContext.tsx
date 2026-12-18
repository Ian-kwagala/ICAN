import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  collection,
  getDocs,
  limit,
  onSnapshot,
  query,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { ICAN_DEFAULT_CATALOG } from '../../shared/icanSeedData.js';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';

export type IcanCatalog = typeof ICAN_DEFAULT_CATALOG;

export interface SubmittedApplicationRecord {
  id: string;
  referenceCode: string;
  campusId: string;
  studentFirstName: string;
  studentLastName: string;
  applyingClass: string;
  entryTerm: string;
  status: string;
}

export interface SubmittedInquiryRecord {
  id: string;
  topic: string;
  campusTarget: string;
  message: string;
  status: string;
}

interface SiteContextValue {
  catalog: IcanCatalog;
  user: User | null;
  myApplications: SubmittedApplicationRecord[];
  myInquiries: SubmittedInquiryRecord[];
  donateModalOpen: boolean;
  openDonateModal: () => void;
  closeDonateModal: () => void;
  signOutUser: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [catalog, setCatalog] = useState<IcanCatalog>(ICAN_DEFAULT_CATALOG);
  const [user, setUser] = useState<User | null>(null);
  const [myApplications, setMyApplications] = useState<SubmittedApplicationRecord[]>([]);
  const [myInquiries, setMyInquiries] = useState<SubmittedInquiryRecord[]>([]);
  const [donateModalOpen, setDonateModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/catalog')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.catalog) {
          setCatalog(data.catalog as IcanCatalog);
        }
      })
      .catch(() => {
        // Keep initial structured catalog if offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let unsubApps: Unsubscribe | null = null;
    let unsubInquiries: Unsubscribe | null = null;

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubApps?.();
      unsubApps = null;
      unsubInquiries?.();
      unsubInquiries = null;

      setUser(currentUser);

      if (!currentUser) {
        setMyApplications([]);
        setMyInquiries([]);
        return;
      }

      // Authenticated read of site_catalog keeps client catalog synced directly with Firestore
      getDocs(query(collection(db, 'site_catalog'), limit(20)))
        .then((snap) => {
          if (!snap.empty) {
            const nextCatalog: Record<string, unknown> = { ...ICAN_DEFAULT_CATALOG };
            snap.forEach((docSnap) => {
              const d = docSnap.data();
              if (typeof d.payloadJson === 'string') {
                try {
                  nextCatalog[docSnap.id] = JSON.parse(d.payloadJson);
                } catch {
                  // Ignore malformed override
                }
              }
            });
            setCatalog(nextCatalog as IcanCatalog);
          }
        })
        .catch((err) => handleFirestoreError(err, OperationType.LIST, 'site_catalog'));

      const appsQuery = query(
        collection(db, 'admission_applications'),
        where('ownerId', '==', currentUser.uid),
        limit(25)
      );
      unsubApps = onSnapshot(
        appsQuery,
        (snap) => {
          const items: SubmittedApplicationRecord[] = [];
          snap.forEach((d) => {
            const data = d.data();
            items.push({
              id: d.id,
              referenceCode: String(data.referenceCode || ''),
              campusId: String(data.campusId || ''),
              studentFirstName: String(data.studentFirstName || ''),
              studentLastName: String(data.studentLastName || ''),
              applyingClass: String(data.applyingClass || ''),
              entryTerm: String(data.entryTerm || ''),
              status: String(data.status || 'submitted'),
            });
          });
          setMyApplications(items);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'admission_applications')
      );

      const inquiriesQuery = query(
        collection(db, 'contact_inquiries'),
        where('ownerId', '==', currentUser.uid),
        limit(25)
      );
      unsubInquiries = onSnapshot(
        inquiriesQuery,
        (snap) => {
          const items: SubmittedInquiryRecord[] = [];
          snap.forEach((d) => {
            const data = d.data();
            items.push({
              id: d.id,
              topic: String(data.topic || ''),
              campusTarget: String(data.campusTarget || ''),
              message: String(data.message || ''),
              status: String(data.status || 'received'),
            });
          });
          setMyInquiries(items);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'contact_inquiries')
      );
    });

    return () => {
      unsubApps?.();
      unsubInquiries?.();
      unsubAuth();
    };
  }, []);

  const signOutUser = async () => {
    await signOut(auth);
  };

  return (
    <SiteContext.Provider
      value={{
        catalog,
        user,
        myApplications,
        myInquiries,
        donateModalOpen,
        openDonateModal: () => setDonateModalOpen(true),
        closeDonateModal: () => setDonateModalOpen(false),
        signOutUser,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
