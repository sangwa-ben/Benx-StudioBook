-- StudioBook evidence inventory
-- Run as the STUDIOBOOK schema owner in SQL Developer.
-- This is a read-only inventory; it does not create or modify database objects.
SET ECHO ON
SET FEEDBACK ON
SET PAGESIZE 100
SET LINESIZE 180
SET SERVEROUTPUT ON
COLUMN object_name FORMAT A32
COLUMN object_type FORMAT A24
COLUMN constraint_name FORMAT A32
COLUMN table_name FORMAT A28
COLUMN index_name FORMAT A32

PROMPT ============================================================
PROMPT STUDIOBOOK DATABASE EVIDENCE INVENTORY
PROMPT ============================================================

PROMPT [1] Current database and schema context
SELECT
    SYS_CONTEXT('USERENV', 'DB_NAME') AS database_name,
    SYS_CONTEXT('USERENV', 'CON_NAME') AS container_name,
    SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA') AS current_schema
FROM dual;

PROMPT [2] User tables
SELECT table_name
FROM user_tables
ORDER BY table_name;

PROMPT [3] Table row counts (dictionary statistics; may be NULL or stale)
SELECT table_name, num_rows
FROM user_tables
ORDER BY table_name;

PROMPT [4] Constraints
SELECT table_name, constraint_name, constraint_type, status
FROM user_constraints
ORDER BY table_name, constraint_type, constraint_name;

PROMPT [5] Indexes
SELECT table_name, index_name, uniqueness, status
FROM user_indexes
ORDER BY table_name, index_name;

PROMPT [6] PL/SQL objects and compilation status
SELECT object_name, object_type, status
FROM user_objects
WHERE object_type IN ('PACKAGE', 'PACKAGE BODY', 'PROCEDURE', 'FUNCTION', 'TRIGGER')
ORDER BY object_type, object_name;

PROMPT [7] Views
SELECT view_name
FROM user_views
ORDER BY view_name;

PROMPT [8] Audit log row count, if the table exists
DECLARE
    l_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO l_count FROM user_tables WHERE table_name = 'AUDIT_LOG';
    IF l_count = 1 THEN
        EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM audit_log' INTO l_count;
        DBMS_OUTPUT.PUT_LINE('AUDIT_LOG rows: ' || l_count);
    ELSE
        DBMS_OUTPUT.PUT_LINE('AUDIT_LOG table is not present in this schema.');
    END IF;
END;
/

PROMPT ============================================================
PROMPT END OF READ-ONLY INVENTORY
PROMPT ============================================================
