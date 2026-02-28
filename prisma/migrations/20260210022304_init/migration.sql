-- CreateTable
CREATE TABLE "guidelines" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "estimated_time" TEXT NOT NULL,
    "tags" TEXT[],
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "guidelines_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "guideline_steps" (
    "id" TEXT NOT NULL,
    "guideline_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "goal" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "code" TEXT,
    "code_language" TEXT,
    "common_mistake" TEXT,
    "duration_frames" INTEGER NOT NULL DEFAULT 120,
    "order" INTEGER NOT NULL,
    "media" JSONB,
    "attachments" JSONB,

    CONSTRAINT "guideline_steps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "guideline_progress" (
    "id" TEXT NOT NULL,
    "guideline_id" TEXT NOT NULL,
    "steps_progress" JSONB NOT NULL DEFAULT '{}',
    "current_step_id" TEXT,
    "started_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "guideline_progress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "templates" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT NOT NULL,
    "platform" TEXT,
    "tags" TEXT[],
    "content" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "templates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "brand_voices" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "tone" TEXT[],
    "style" TEXT[],
    "guidelines" TEXT[],
    "examples" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "brand_voices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "checklists" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "items" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "checklists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "settings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "theme" TEXT NOT NULL DEFAULT 'system',
    "auto_save" BOOLEAN NOT NULL DEFAULT true,
    "notifications" BOOLEAN NOT NULL DEFAULT true,
    "language" TEXT NOT NULL DEFAULT 'vi',

    CONSTRAINT "settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "guideline_steps_guideline_id_idx" ON "guideline_steps"("guideline_id");

-- CreateIndex
CREATE UNIQUE INDEX "guideline_steps_guideline_id_order_key" ON "guideline_steps"("guideline_id", "order");

-- CreateIndex
CREATE UNIQUE INDEX "guideline_progress_guideline_id_key" ON "guideline_progress"("guideline_id");

-- CreateIndex
CREATE INDEX "guideline_progress_guideline_id_idx" ON "guideline_progress"("guideline_id");

-- AddForeignKey
ALTER TABLE "guideline_steps" ADD CONSTRAINT "guideline_steps_guideline_id_fkey" FOREIGN KEY ("guideline_id") REFERENCES "guidelines"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "guideline_progress" ADD CONSTRAINT "guideline_progress_guideline_id_fkey" FOREIGN KEY ("guideline_id") REFERENCES "guidelines"("id") ON DELETE CASCADE ON UPDATE CASCADE;
