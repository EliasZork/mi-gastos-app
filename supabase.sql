-- Crear Tabla de Categorías
CREATE TABLE categorias (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('Fijo', 'Variable')),
  icono TEXT,
  color TEXT,
  creado_el TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Crear Tabla de Métodos de Pago
CREATE TABLE metodos_pago (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('Efectivo', 'Credito', 'Debito')),
  creado_el TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Crear Tabla de Movimientos / Gastos
CREATE TABLE movimientos (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  fecha DATE NOT NULL DEFAULT CURRENT_DATE,
  monto NUMERIC(10, 2) NOT NULL,
  descripcion TEXT,
  categoria_id UUID REFERENCES categorias(id) ON DELETE RESTRICT,
  metodo_pago_id UUID REFERENCES metodos_pago(id) ON DELETE RESTRICT,
  creado_el TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Insertar Categorías por Defecto (Opcional pero recomendado)
INSERT INTO categorias (nombre, tipo, icono, color) VALUES 
('Alimentación', 'Variable', 'shopping-cart', '#10b981'),
('Transporte', 'Variable', 'car', '#3b82f6'),
('Servicios', 'Fijo', 'zap', '#eab308'),
('Ocio', 'Variable', 'coffee', '#ec4899'),
('Vivienda', 'Fijo', 'home', '#6366f1');

-- Insertar Métodos de Pago por Defecto
INSERT INTO metodos_pago (nombre, tipo) VALUES 
('Efectivo', 'Efectivo'),
('Tarjeta Crédito Principal', 'Credito'),
('Tarjeta Débito/Nómina', 'Debito');

-- ==========================================
-- SOLUCIÓN DE PERMISOS (ROW LEVEL SECURITY)
-- ==========================================
-- Como no hemos integrado un sistema de Login aún,
-- necesitamos decirle a Supabase que permita leer y escribir
-- usando la key anónima pública.

ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir todo a categorias" ON categorias;
CREATE POLICY "Permitir todo a categorias" ON categorias FOR ALL USING (true);

ALTER TABLE metodos_pago ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir todo a metodos" ON metodos_pago;
CREATE POLICY "Permitir todo a metodos" ON metodos_pago FOR ALL USING (true);

ALTER TABLE movimientos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir todo a movimientos" ON movimientos;
CREATE POLICY "Permitir todo a movimientos" ON movimientos FOR ALL USING (true);
