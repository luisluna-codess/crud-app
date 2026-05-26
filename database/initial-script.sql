--  crud_db
-- Enum para estado de tarea
CREATE TYPE task_status AS ENUM ('pending', 'in_progress', 'done');

-- Tabla user
CREATE TABLE "user" (
  usr_uid        BIGSERIAL PRIMARY KEY,
  usr_name       VARCHAR(100) NOT NULL,
  usr_email      VARCHAR(150) NOT NULL UNIQUE,
  usr_password   VARCHAR(255) NOT NULL DEFAULT '',
  usr_active     BOOLEAN NOT NULL DEFAULT true,
  usr_created_at TIMESTAMP WITH TIME ZONE,
  usr_updated_at TIMESTAMP WITH TIME ZONE
);
-- Si ya tienes la tabla, corre: ALTER TABLE "user" ADD COLUMN usr_password VARCHAR(255) NOT NULL DEFAULT '';

-- Tabla task
CREATE TABLE task (
  tsk_uid         BIGSERIAL PRIMARY KEY,
  tsk_usr_uid     BIGINT NOT NULL,
  tsk_title       VARCHAR(150) NOT NULL,
  tsk_description TEXT,
  tsk_status      task_status NOT NULL DEFAULT 'pending',
  tsk_active      BOOLEAN NOT NULL DEFAULT true,
  tsk_created_at  TIMESTAMP WITH TIME ZONE,
  tsk_updated_at  TIMESTAMP WITH TIME ZONE,
  CONSTRAINT fk_task_user FOREIGN KEY (tsk_usr_uid) REFERENCES "user"(usr_uid)
);


CREATE TABLE role (
  rol_uid        BIGSERIAL PRIMARY KEY,
  rol_name       VARCHAR(50) NOT NULL UNIQUE,  -- 'super','admin','regular'
  rol_active     BOOLEAN NOT NULL DEFAULT true,
  rol_created_at TIMESTAMP WITH TIME ZONE,
  rol_updated_at TIMESTAMP WITH TIME ZONE
);

INSERT INTO role (rol_name) VALUES ('super'), ('admin'), ('regular');


CREATE TABLE user_role (
  usr_rol_uid        BIGSERIAL PRIMARY KEY,
  usr_rol_usr_uid    BIGINT NOT NULL UNIQUE,
  usr_rol_rol_uid    BIGINT NOT NULL,
  usr_rol_active     BOOLEAN NOT NULL DEFAULT true,
  usr_rol_created_at TIMESTAMP WITH TIME ZONE,
  usr_rol_updated_at TIMESTAMP WITH TIME ZONE,
  CONSTRAINT fk_usr_rol_user FOREIGN KEY (usr_rol_usr_uid) REFERENCES "user"(usr_uid),
  CONSTRAINT fk_usr_rol_role FOREIGN KEY (usr_rol_rol_uid) REFERENCES role(rol_uid)
);