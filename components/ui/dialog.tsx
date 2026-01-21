import * as React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View, ViewProps } from "react-native";
import { XIcon } from "lucide-react-native";

interface DialogContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DialogContext = React.createContext<DialogContextValue | undefined>(undefined);

interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

function Dialog({ open = false, onOpenChange, children }: DialogProps) {
  return (
    <DialogContext.Provider value={{ open, onOpenChange: onOpenChange || (() => {}) }}>
      {children}
    </DialogContext.Provider>
  );
}

interface DialogTriggerProps {
  asChild?: boolean;
  children: React.ReactElement;
}

function DialogTrigger({ children, asChild }: DialogTriggerProps) {
  const context = React.useContext(DialogContext);
  if (!context) return children;

  const element = children as React.ReactElement<any>;
  return React.cloneElement(element, {
    onPress: () => context.onOpenChange(true),
  } as any);
}

function DialogPortal({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

interface DialogCloseProps {
  children: React.ReactElement;
}

function DialogClose({ children }: DialogCloseProps) {
  const context = React.useContext(DialogContext);
  if (!context) return children;

  const element = children as React.ReactElement<any>;
  return React.cloneElement(element, {
    onPress: () => context.onOpenChange(false),
  } as any);
}

function DialogOverlay({ style, ...props }: ViewProps) {
  return <View style={[styles.overlay, style]} {...props} />;
}

interface DialogContentProps extends ViewProps {
  children: React.ReactNode;
}

function DialogContent({ style, children, ...props }: DialogContentProps) {
  const context = React.useContext(DialogContext);
  if (!context) return null;

  return (
    <Modal
      visible={context.open}
      transparent={true}
      animationType="fade"
      onRequestClose={() => context.onOpenChange(false)}
    >
      <View style={styles.modalContainer}>
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => context.onOpenChange(false)}
        />
        <View style={[styles.content, style]} {...props}>
          {children}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => context.onOpenChange(false)}
            activeOpacity={0.7}
          >
            <XIcon color="#6B7280" size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

interface DialogHeaderProps extends ViewProps {
  children: React.ReactNode;
}

function DialogHeader({ style, children, ...props }: DialogHeaderProps) {
  return (
    <View style={[styles.header, style]} {...props}>
      {children}
    </View>
  );
}

interface DialogFooterProps extends ViewProps {
  children: React.ReactNode;
}

function DialogFooter({ style, children, ...props }: DialogFooterProps) {
  return (
    <View style={[styles.footer, style]} {...props}>
      {children}
    </View>
  );
}

interface DialogTitleProps {
  children: React.ReactNode;
  style?: any;
}

function DialogTitle({ style, children, ...props }: DialogTitleProps) {
  return (
    <Text style={[styles.title, style]} {...props}>
      {children}
    </Text>
  );
}

interface DialogDescriptionProps {
  children: React.ReactNode;
  style?: any;
}

function DialogDescription({ style, children, ...props }: DialogDescriptionProps) {
  return (
    <Text style={[styles.description, style]} {...props}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    width: '90%',
    maxWidth: 500,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    gap: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
  },
});

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
