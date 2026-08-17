CREATE TABLE "agencias" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(100) NOT NULL,
	"direccion" varchar(255) NOT NULL,
	"ciudad" varchar(100) NOT NULL,
	"telefono" varchar(20),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "agencias_nombre_unique" UNIQUE("nombre")
);
--> statement-breakpoint
CREATE TABLE "clientes" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"documento" varchar(20) NOT NULL,
	"telefono" varchar(20),
	"email" varchar(150),
	"direccion" varchar(255),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "clientes_documento_unique" UNIQUE("documento")
);
--> statement-breakpoint
CREATE TABLE "repartidores" (
	"id" serial PRIMARY KEY NOT NULL,
	"agencia_id" integer NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"documento" varchar(20) NOT NULL,
	"telefono" varchar(20),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "repartidores_documento_unique" UNIQUE("documento")
);
--> statement-breakpoint
CREATE TABLE "tarifas" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(50) NOT NULL,
	"descripcion" varchar(255),
	"precio_base" double precision NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "tarifas_nombre_unique" UNIQUE("nombre")
);
--> statement-breakpoint
CREATE TABLE "paquetes" (
	"id" serial PRIMARY KEY NOT NULL,
	"codigo" varchar(20) NOT NULL,
	"descripcion" varchar(255) NOT NULL,
	"peso" double precision NOT NULL,
	"estado" varchar(30) DEFAULT 'REGISTRADO' NOT NULL,
	"costo" double precision NOT NULL,
	"agencia_origen_id" integer NOT NULL,
	"agencia_destino_id" integer NOT NULL,
	"cliente_remitente_id" integer NOT NULL,
	"repartidor_id" integer,
	"tarifa_id" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "paquetes_codigo_unique" UNIQUE("codigo")
);
--> statement-breakpoint
CREATE TABLE "seguimientos" (
	"id" serial PRIMARY KEY NOT NULL,
	"paquete_id" integer NOT NULL,
	"agencia_id" integer,
	"repartidor_id" integer,
	"estado" varchar(30) NOT NULL,
	"descripcion" varchar(255),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "repartidores" ADD CONSTRAINT "repartidores_agencia_id_agencias_id_fk" FOREIGN KEY ("agencia_id") REFERENCES "public"."agencias"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "paquetes" ADD CONSTRAINT "paquetes_agencia_origen_id_agencias_id_fk" FOREIGN KEY ("agencia_origen_id") REFERENCES "public"."agencias"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "paquetes" ADD CONSTRAINT "paquetes_agencia_destino_id_agencias_id_fk" FOREIGN KEY ("agencia_destino_id") REFERENCES "public"."agencias"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "paquetes" ADD CONSTRAINT "paquetes_cliente_remitente_id_clientes_id_fk" FOREIGN KEY ("cliente_remitente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "paquetes" ADD CONSTRAINT "paquetes_repartidor_id_repartidores_id_fk" FOREIGN KEY ("repartidor_id") REFERENCES "public"."repartidores"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "paquetes" ADD CONSTRAINT "paquetes_tarifa_id_tarifas_id_fk" FOREIGN KEY ("tarifa_id") REFERENCES "public"."tarifas"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seguimientos" ADD CONSTRAINT "seguimientos_paquete_id_paquetes_id_fk" FOREIGN KEY ("paquete_id") REFERENCES "public"."paquetes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seguimientos" ADD CONSTRAINT "seguimientos_agencia_id_agencias_id_fk" FOREIGN KEY ("agencia_id") REFERENCES "public"."agencias"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seguimientos" ADD CONSTRAINT "seguimientos_repartidor_id_repartidores_id_fk" FOREIGN KEY ("repartidor_id") REFERENCES "public"."repartidores"("id") ON DELETE set null ON UPDATE no action;