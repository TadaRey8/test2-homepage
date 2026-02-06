const jaDate = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

export function formatDate(date: string) {
  return jaDate.format(new Date(date));
}

export function formatDateRange(dateStart: string, dateEnd?: string) {
  if (!dateEnd || dateStart === dateEnd) {
    return formatDate(dateStart);
  }

  return `${formatDate(dateStart)} - ${formatDate(dateEnd)}`;
}
