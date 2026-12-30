-- CreateIndex
CREATE INDEX "idx_notes_user_id_created_at" ON "notes"("user_id", "created_at");
