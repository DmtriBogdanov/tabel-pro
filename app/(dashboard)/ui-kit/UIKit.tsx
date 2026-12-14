
"use client";

import {type FormEvent, useId, useState,} from "react";

import {
  ArrowRight,
  Hash,
  Mail,
  Pencil,
  Plus,
  Save,
  Search,
  SearchX,
  Users,
} from "lucide-react";

import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

import Card, {
  CardContent,
  CardFooter,
  CardHeader,
  type CardPadding,
} from "@/components/ui/Card";

import Table, {type TableColumn,} from "@/components/ui/Table";

import Pagination from "@/components/ui/Pagination";

import Modal, {type ModalSize,} from "@/components/ui/Modal";

import {useToast} from "@/components/ui/Toast";

import EmptyState from "@/components/ui/EmptyState";

import Skeleton, {
  SkeletonCard,
  SkeletonTable,
  SkeletonText,
} from "@/components/ui/Skeleton";

import {
  badgeVariants,
  buttonSizes,
  buttonVariants,
  colors,
  type DemoEmployee,
  departmentOptions,
  employees,
} from "./demo-data";

import styles from "./UIKit.module.css";

export default function UIKit() {
  const toast = useToast();

  return (
    <div className={styles.page}>
      <PageHeader
        title="UI Kit"
        description="Библиотека компонентов приложения Табель PRO"
        status={
          <Badge variant="primary">
            Design System
          </Badge>
        }
        actions={
          <Button
            variant="outline"
            onClick={() =>
              toast.info(
                "UI Kit",
                "Все данные на странице демонстрационные.",
              )
            }
          >
            О библиотеке
          </Button>
        }
      />

      <div className={styles.stats}>
        <Card padding="sm">
          <CardContent>
            <div className={styles.stat}>
              <p>Основных компонентов</p>
              <strong>13</strong>
            </div>
          </CardContent>
        </Card>

        <Card padding="sm">
          <CardContent>
            <div className={styles.stat}>
              <p>Сторонних UI-библиотек</p>
              <strong>0</strong>
            </div>
          </CardContent>
        </Card>
      </div>

      <FoundationDemo />
      <ButtonsDemo />
      <FormsDemo />
      <CardsDemo />
      <TableDemo />
      <FeedbackDemo />
      <StatesDemo />
    </div>
  );
}

function FoundationDemo() {
  return (
    <Card>
      <CardHeader
        heading="Основы дизайна"
        description="Цветовые переменные и типографика"
      />

      <CardContent>
        <div className={styles.stack}>
          <h3 className={styles.sectionTitle}>
            Цветовая палитра
          </h3>

          <div className={styles.palette}>
            {colors.map((color) => (
              <div
                key={color.variable}
                className={styles.colorItem}
              >
                <div
                  className={styles.swatch}
                  style={{
                    backgroundColor:
                      `var(${color.variable})`,
                  }}
                  aria-hidden="true"
                />

                <strong>{color.name}</strong>

                <code>{color.variable}</code>
              </div>
            ))}
          </div>

          <h3 className={styles.sectionTitle}>
            Типографика
          </h3>

          <div className={styles.typography}>
            <p className={styles.typeHeading}>
              Заголовок страницы — 28 px
            </p>

            <p className={styles.typeCardTitle}>
              Заголовок карточки — 18 px
            </p>

            <p className={styles.typeBody}>
              Основной текст — 14 px
            </p>

            <p className={styles.typeSecondary}>
              Вторичный текст — 13 px
            </p>

            <p className={styles.typeCaption}>
              Подпись — 12 px
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ButtonsDemo() {
  const toast = useToast();

  const [loading, setLoading] = useState(false);

  return (
    <Card>
      <CardHeader
        heading="Button"
        description="Варианты, размеры и состояния кнопок"
      />

      <CardContent>
        <div className={styles.stack}>
          <h3 className={styles.sectionTitle}>
            Варианты
          </h3>

          <div className={styles.row}>
            {buttonVariants.map((variant) => (
              <Button
                key={variant}
                variant={variant}
                onClick={() =>
                  toast.info(`Button: ${variant}`)
                }
              >
                {variant}
              </Button>
            ))}
          </div>

          <h3 className={styles.sectionTitle}>
            Размеры
          </h3>

          <div className={styles.row}>
            {buttonSizes.map((size) => (
              <Button
                key={size}
                size={size}
                onClick={() =>
                  toast.info(`Размер: ${size}`)
                }
              >
                {size}
              </Button>
            ))}
          </div>

          <h3 className={styles.sectionTitle}>
            Иконки и состояния
          </h3>

          <div className={styles.row}>
            <Button
              leftIcon={<Plus />}
              onClick={() =>
                toast.success("Тестовое добавление")
              }
            >
              Добавить
            </Button>

            <Button
              variant="outline"
              rightIcon={<ArrowRight />}
              onClick={() =>
                toast.info("Тестовый переход")
              }
            >
              Продолжить
            </Button>

            <Button
              variant="outline"
              iconOnly
              aria-label="Тестовое редактирование"
              onClick={() =>
                toast.info("Тестовое редактирование")
              }
            >
              <Pencil />
            </Button>

            <Button disabled>
              Недоступна
            </Button>

            <Button
              loading={loading}
              leftIcon={<Save />}
              onClick={() =>
                toast.success("Тестовое сохранение")
              }
            >
              {loading
                ? "Сохранение..."
                : "Сохранить"}
            </Button>
          </div>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={loading}
              onChange={(event) =>
                setLoading(event.target.checked)
              }
            />
            Включить состояние загрузки
          </label>

          <Button
            fullWidth
            onClick={() =>
              toast.info("Полноширинная кнопка")
            }
          >
            Full Width
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function FormsDemo() {
  const toast = useToast();

  const [result, setResult] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const data = new FormData(
      event.currentTarget,
    );

    setResult(
      JSON.stringify(
        Object.fromEntries(data.entries()),
        null,
        2,
      ),
    );

    toast.success(
      "Форма заполнена",
      "Демонстрационные данные успешно проверены.",
    );
  }

  return (
    <Card>
      <CardHeader
        heading="Input, Select и Textarea"
        description="Элементы форм и состояния полей"
      />

      <CardContent>
        <div className={styles.stack}>
          <form
            className={styles.stack}
            onSubmit={handleSubmit}
            onReset={() => setResult("")}
          >
            <div className={styles.formGrid}>
              <Input
                label="Табельный номер"
                name="personnelNumber"
                defaultValue="0001"
                leftIcon={<Hash />}
                hint="Уникальный номер сотрудника"
                required
              />

              <Input
                label="Фамилия"
                name="lastName"
                defaultValue="Иванов"
                required
              />

              <Input
                label="Электронная почта"
                name="email"
                type="email"
                leftIcon={<Mail />}
                placeholder="employee@example.com"
              />

              <Input
                label="Дата приёма"
                name="hireDate"
                type="date"
                required
              />

              <Select
                label="Подразделение"
                name="departmentId"
                options={departmentOptions}
                placeholder="Выберите подразделение"
                required
              />

              <Input
                label="Только для чтения"
                name="readOnlyExample"
                defaultValue="ДЕМО-001"
                readOnly
              />

              <Input
                label="Недоступное поле"
                name="disabledExample"
                defaultValue="Недоступно"
                disabled
              />
            </div>

            <Textarea
              label="Примечание"
              name="notes"
              placeholder="Дополнительная информация"
              hint="Не более 500 символов"
              maxLength={500}
              rows={4}
            />

            <div className={styles.row}>
              <Button
                type="reset"
                variant="outline"
              >
                Сбросить
              </Button>

              <Button
                type="submit"
                leftIcon={<Save />}
              >
                Отправить форму
              </Button>
            </div>
          </form>

          <h3 className={styles.sectionTitle}>
            Состояния ошибок
          </h3>

          <div className={styles.formGrid}>
            <Input
              label="Поле с ошибкой"
              placeholder="Введите имя"
              error="Обязательное поле"
            />

            <Select
              label="Выбор с ошибкой"
              options={departmentOptions}
              placeholder="Выберите подразделение"
              error="Необходимо выбрать значение"
            />

            <Textarea
              label="Многострочное поле с ошибкой"
              error="Укажите причину корректировки"
              rows={3}
            />
          </div>

          {result && (
            <pre className={styles.result}>
              {result}
            </pre>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function CardsDemo() {
  const cardPaddings: CardPadding[] = [
    "sm",
    "md",
    "lg",
  ];

  return (
    <Card>
      <CardHeader
        heading="Card и Badge"
        description="Контейнеры и обозначения статусов"
      />

      <CardContent>
        <div className={styles.stack}>
          <h3 className={styles.sectionTitle}>
            Варианты отступов Card
          </h3>

          <div className={styles.cardsGrid}>
            {cardPaddings.map((padding) => (
              <Card
                key={padding}
                padding={padding}
              >
                <CardHeader
                  heading={`Padding: ${padding}`}
                  headingLevel={4}
                />

                <CardContent>
                  <p>Содержимое карточки</p>
                </CardContent>

                <CardFooter>
                  <Badge variant="neutral">
                    Footer
                  </Badge>
                </CardFooter>
              </Card>
            ))}
          </div>

          <h3 className={styles.sectionTitle}>
            Цветовые варианты Badge
          </h3>

          <div className={styles.row}>
            {badgeVariants.map((variant) => (
              <Badge
                key={variant}
                variant={variant}
                dot
              >
                {variant}
              </Badge>
            ))}
          </div>

          <h3 className={styles.sectionTitle}>
            Размеры Badge
          </h3>

          <div className={styles.row}>
            <Badge
              size="sm"
              variant="success"
              dot
            >
              Small
            </Badge>

            <Badge
              size="md"
              variant="success"
              dot
            >
              Medium
            </Badge>

            <Badge variant="info">
              Без точки
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TableDemo() {
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(3);
  const [striped, setStriped] = useState(false);

  const query = search.trim().toLowerCase();

  const filteredEmployees = employees.filter(
    (employee) =>
      [
        employee.fullName,
        employee.personnelNumber,
        employee.position,
      ].some((value) =>
        value.toLowerCase().includes(query),
      ),
  );

  const startIndex = (page - 1) * pageSize;

  const visibleEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + pageSize,
  );

  const columns: TableColumn<DemoEmployee>[] = [
    {
      id: "personnelNumber",
      header: "Табельный №",
      width: 130,
      cell: (employee) =>
        employee.personnelNumber,
    },
    {
      id: "fullName",
      header: "Сотрудник",
      rowHeader: true,
      cell: (employee) =>
        employee.fullName,
    },
    {
      id: "position",
      header: "Должность",
      cell: (employee) =>
        employee.position,
    },
    {
      id: "status",
      header: "Статус",
      align: "center",
      cell: (employee) => (
        <Badge
          variant={
            employee.isArchived
              ? "neutral"
              : "success"
          }
          size="sm"
          dot
        >
          {employee.isArchived
            ? "В архиве"
            : "Активен"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "Действия",
      align: "end",
      width: 90,
      cell: (employee) => (
        <Button
          variant="outline"
          size="sm"
          iconOnly
          aria-label={
            `Редактировать ${employee.fullName}`
          }
          onClick={() =>
            toast.info(
              "Выбран сотрудник",
              employee.fullName,
            )
          }
        >
          <Pencil />
        </Button>
      ),
    },
  ];

  return (
    <Card>
      <CardHeader
        heading="Table и Pagination"
        description="Поиск, колонки и постраничная навигация"
        actions={
          <Badge variant="neutral">
            Всего: {employees.length}
          </Badge>
        }
      />

      <CardContent>
        <div className={styles.stack}>
          <div className={styles.formGrid}>
            <Input
              label="Поиск сотрудников"
              type="search"
              leftIcon={<Search />}
              placeholder="ФИО или должность"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />

            <Select
              label="Записей на странице"
              value={String(pageSize)}
              options={[
                { value: "1", label: "1" },
                { value: "3", label: "3" },
                { value: "6", label: "6" },
              ]}
              onChange={(event) => {
                setPageSize(
                  Number(event.target.value),
                );

                setPage(1);
              }}
            />
          </div>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={striped}
              onChange={(event) =>
                setStriped(event.target.checked)
              }
            />
            Чередование цвета строк
          </label>

          {filteredEmployees.length === 0 ? (
            <EmptyState
              title="Сотрудники не найдены"
              description="Попробуйте изменить поисковый запрос."
              icon={<SearchX />}
              headingLevel={3}
              size="sm"
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearch("");
                    setPage(1);
                  }}
                >
                  Сбросить поиск
                </Button>
              }
            />
          ) : (
            <Table
              columns={columns}
              rows={visibleEmployees}
              getRowKey={(employee) => employee.id}
              caption="Демонстрационный список сотрудников"
              minWidth={800}
              striped={striped}
            />
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Pagination
          page={page}
          pageSize={pageSize}
          totalItems={filteredEmployees.length}
          onPageChange={setPage}
          ariaLabel="Навигация по демонстрационной таблице"
        />
      </CardFooter>
    </Card>
  );
}

function FeedbackDemo() {
  const toast = useToast();

  const formId = useId();

  const [open, setOpen] = useState(false);
  const [size, setSize] =
    useState<ModalSize>("md");

  const [closeOnEscape, setCloseOnEscape] =
    useState(true);

  const [closeOnBackdrop, setCloseOnBackdrop] =
    useState(true);

  const [closeDisabled, setCloseDisabled] =
    useState(false);

  function closeModal() {
    if (!closeDisabled) {
      setOpen(false);
    }
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (closeDisabled) {
      return;
    }

    const data = new FormData(
      event.currentTarget,
    );

    const name = String(
      data.get("employeeName") ?? "",
    );

    event.currentTarget.reset();

    setOpen(false);

    toast.success(
      "Демонстрационная форма сохранена",
      name,
    );
  }

  return (
    <>
      <Card>
        <CardHeader
          heading="Modal"
          description="Размеры и управление закрытием"
        />

        <CardContent>
          <div className={styles.stack}>
            <Select
              label="Размер модального окна"
              value={size}
              options={[
                { value: "sm", label: "Small" },
                { value: "md", label: "Medium" },
                { value: "lg", label: "Large" },
                { value: "xl", label: "Extra Large" },
              ]}
              onChange={(event) =>
                setSize(
                  event.target.value as ModalSize,
                )
              }
            />

            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={closeOnEscape}
                onChange={(event) =>
                  setCloseOnEscape(event.target.checked)
                }
              />
              Закрытие по Escape
            </label>

            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={closeOnBackdrop}
                onChange={(event) =>
                  setCloseOnBackdrop(event.target.checked)
                }
              />
              Закрытие нажатием на фон
            </label>

            <div className={styles.row}>
              <Button
                leftIcon={<Plus />}
                onClick={() => setOpen(true)}
              >
                Открыть Modal
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader
          heading="Toast"
          description="Типы уведомлений, таймеры и очередь"
        />

        <CardContent>
          <div className={styles.stack}>
            <div className={styles.row}>
              <Button
                onClick={() =>
                  toast.success(
                    "Изменения сохранены",
                    "Успешное уведомление.",
                  )
                }
              >
                Success
              </Button>

              <Button
                variant="danger"
                onClick={() =>
                  toast.error(
                    "Ошибка сохранения",
                    "Закрывается вручную.",
                  )
                }
              >
                Error
              </Button>

              <Button
                variant="secondary"
                onClick={() =>
                  toast.warning(
                    "Требуется проверка",
                    "Закрывается вручную.",
                  )
                }
              >
                Warning
              </Button>

              <Button
                variant="outline"
                onClick={() =>
                  toast.info(
                    "Информация",
                    "Обычное уведомление.",
                  )
                }
              >
                Info
              </Button>
            </div>

            <div className={styles.row}>
              <Button
                variant="outline"
                onClick={() => {
                  for (let index = 1; index <= 5; index++) {
                    toast.info(
                      `Уведомление №${index}`,
                      "Проверка очереди",
                      { duration: 4000 },
                    );
                  }
                }}
              >
                Создать 5 уведомлений
              </Button>

              <Button
                variant="outline"
                onClick={() =>
                  toast.info(
                    "Постоянное уведомление",
                    "Закройте его вручную.",
                    { duration: 0 },
                  )
                }
              >
                Без таймера
              </Button>

              <Button
                variant="ghost"
                onClick={toast.clear}
              >
                Очистить уведомления
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Modal
        open={open}
        onClose={closeModal}
        title="Демонстрационная форма"
        description="Проверка совместной работы компонентов"
        size={size}
        closeOnEscape={closeOnEscape}
        closeOnBackdrop={closeOnBackdrop}
        closeDisabled={closeDisabled}
        footer={
          <>
            <Button
              variant="outline"
              disabled={closeDisabled}
              onClick={closeModal}
            >
              Отмена
            </Button>

            <Button
              type="submit"
              form={formId}
              disabled={closeDisabled}
              leftIcon={<Save />}
            >
              Сохранить
            </Button>
          </>
        }
      >
        <form
          id={formId}
          className={styles.stack}
          onSubmit={handleSubmit}
        >
          <Input
            label="ФИО сотрудника"
            name="employeeName"
            required
          />

          <Select
            label="Подразделение"
            name="departmentId"
            options={departmentOptions}
            placeholder="Выберите подразделение"
          />

          <Textarea
            label="Примечание"
            name="notes"
            rows={4}
          />

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={closeDisabled}
              onChange={(event) =>
                setCloseDisabled(event.target.checked)
              }
            />
            Заблокировать закрытие
          </label>

          <Button
            variant="outline"
            onClick={() =>
              toast.info(
                "Уведомление из Modal",
                "Появится после закрытия окна.",
              )
            }
          >
            Создать Toast внутри Modal
          </Button>
        </form>
      </Modal>
    </>
  );
}

function StatesDemo() {
  const toast = useToast();

  const [showLoading, setShowLoading] =
    useState(true);

  return (
    <>
      <Card>
        <CardHeader
          heading="EmptyState"
          description="Отсутствие данных и результатов поиска"
        />

        <CardContent>
          <div className={styles.formGrid}>
            <EmptyState
              title="Сотрудники пока не добавлены"
              description="Добавьте первого сотрудника организации."
              icon={<Users />}
              headingLevel={3}
              action={
                <Button
                  leftIcon={<Plus />}
                  onClick={() =>
                    toast.info("Тестовое добавление")
                  }
                >
                  Добавить сотрудника
                </Button>
              }
            />

            <EmptyState
              title="Ничего не найдено"
              description="Измените поисковый запрос."
              icon={<SearchX />}
              headingLevel={3}
              size="sm"
              action={
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.info("Фильтры сброшены")
                  }
                >
                  Сбросить фильтры
                </Button>
              }
            />

            <EmptyState
              title="Нет данных"
              icon={null}
              size="sm"
              headingLevel={3}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader
          heading="Skeleton"
          description="Загрузка текста, карточек и таблиц"
          actions={
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setShowLoading((value) => !value)
              }
            >
              {showLoading
                ? "Завершить загрузку"
                : "Начать загрузку"}
            </Button>
          }
        />

        <CardContent>
          {showLoading ? (
            <div className={styles.stack}>
              <h3 className={styles.sectionTitle}>
                Базовые заглушки
              </h3>

              <Skeleton
                variant="text"
                width="70%"
              />

              <Skeleton
                variant="rect"
                height={64}
              />

              <div className={styles.row}>
                {[32, 48, 64].map((width) => (
                  <Skeleton
                    key={width}
                    variant="circle"
                    width={width}
                  />
                ))}
              </div>

              <SkeletonText lines={4} />

              <h3 className={styles.sectionTitle}>
                Карточки статистики
              </h3>

              <div className={styles.stats}>
                <SkeletonCard />
                <SkeletonCard />
              </div>

              <h3 className={styles.sectionTitle}>
                Таблица
              </h3>

              <SkeletonTable
                rows={4}
                columns={5}
                minWidth={800}
              />
            </div>
          ) : (
            <div className={styles.stack}>
              <div className={styles.stats}>
                <Card padding="sm">
                  <CardContent>
                    <div className={styles.stat}>
                      <p>Демо-сотрудники</p>
                      <strong>{employees.length}</strong>
                    </div>
                  </CardContent>
                </Card>

                <Card padding="sm">
                  <CardContent>
                    <div className={styles.stat}>
                      <p>Пример отчёта</p>
                      <strong>1</strong>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Badge variant="success" dot>
                Загрузка завершена
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
