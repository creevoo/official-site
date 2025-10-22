import {
  ArticleContent,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@shared/components";

type Props = {
  open: boolean;
  onOpenChange: (state: boolean) => void;
};

export function SuccessJoinWaitlistDialog({ open, onOpenChange }: Props) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>🎉 Hurray, you're awesome</DialogTitle>
        </DialogHeader>

        <div className="mt-6 flex flex-col">
          <ArticleContent>
            <p>
              Thank you so much to join the waiting list. We'll send you
              something when creevoo is launching.
            </p>

            <span className="font-mono text-accent text-sm tracking-tight">
              Creevoo, awesome template
            </span>
          </ArticleContent>
        </div>
      </DialogContent>
    </Dialog>
  );
}
