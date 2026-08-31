import type { ComponentType } from "react";
import CommandHub from "@/containers/CommandHub";
import NoticeWorkbench from "@/containers/NoticeWorkbench";
import LitigationSpine from "@/containers/LitigationSpine";
import NoticeRegister from "@/containers/NoticeRegister";
import PaymentRegister from "@/containers/PaymentRegister";
import DeadlineTracker from "@/containers/DeadlineTracker";
import StateCoverage from "@/containers/StateCoverage";
import ReviewQueue from "@/containers/ReviewQueue";
import FilingAck from "@/containers/FilingAck";
import Documents from "@/containers/Documents";
import ClientManagement from "@/containers/ClientManagement";
import GstinConnections from "@/containers/GstinConnections";
import SyncApiUsage from "@/containers/SyncApiUsage";
import Subscription from "@/containers/Subscription";
import Notifications from "@/containers/Notifications";
import ReportsExport from "@/containers/ReportsExport";
import AuditLog from "@/containers/AuditLog";
import HelpSupport from "@/containers/HelpSupport";
import Settings from "@/containers/Settings";

// slug -> container for every page that actually has a finished container,
// whether or not it's wired up in production yet (see `hidden` in
// constants/navigation.ts). Powers the /dev section so the dev team can
// preview finished-but-unshipped pages without touching the real routes.
export const devPageComponents: Record<string, ComponentType> = {
  "command-hub": CommandHub,
  "notice-workbench": NoticeWorkbench,
  "litigation-spine": LitigationSpine,
  "notice-register": NoticeRegister,
  "payment-register": PaymentRegister,
  "deadline-tracker": DeadlineTracker,
  "state-coverage": StateCoverage,
  "review-queue": ReviewQueue,
  "filing-ack": FilingAck,
  documents: Documents,
  "client-management": ClientManagement,
  "gstin-connections": GstinConnections,
  "sync-api-usage": SyncApiUsage,
  subscription: Subscription,
  notifications: Notifications,
  "reports-export": ReportsExport,
  "audit-log": AuditLog,
  "help-support": HelpSupport,
  settings: Settings,
};
