-- CreateTable
CREATE TABLE "schedule_360" (
    "id" TEXT NOT NULL,
    "day_of_week" INTEGER NOT NULL,
    "city" TEXT,
    "location_name" TEXT,
    "address" TEXT,
    "lat" DOUBLE PRECISION,
    "lng" DOUBLE PRECISION,
    "open_time" TEXT,
    "close_time" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "schedule_360_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contact_messages_360" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "subject" TEXT,
    "message" TEXT NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "contact_messages_360_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "menu_categories_360" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "emoji" TEXT,
    "slug" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "menu_categories_360_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "menu_items_360" (
    "id" TEXT NOT NULL,
    "category_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "price" TEXT NOT NULL,
    "image_url" TEXT,
    "badge" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "menu_items_360_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "schedule_360_day_of_week_key" ON "schedule_360"("day_of_week");

-- CreateIndex
CREATE UNIQUE INDEX "menu_categories_360_slug_key" ON "menu_categories_360"("slug");

-- AddForeignKey
ALTER TABLE "menu_items_360" ADD CONSTRAINT "menu_items_360_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "menu_categories_360"("id") ON DELETE CASCADE ON UPDATE CASCADE;
