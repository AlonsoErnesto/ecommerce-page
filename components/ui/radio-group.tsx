import { RadioGroup as HeadlessRadioGroup } from '@headlessui/react'

interface Option<T> {
  name: string
  value: T
  bgColor?: string // Optional for color-swatch style radios
  disabled?: boolean
}

interface RadioGroupProperties<T> {
  label: string
  value: T
  onChange: (value: T) => void
  options: Option<T>[]
  type?: 'list' | 'color-swatch'
  className?: string
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export function RadioGroup<T>({
  label,
  value,
  onChange,
  options,
  type = 'list',
  className = '',
}: RadioGroupProperties<T>) {
  return (
    <HeadlessRadioGroup value={value} onChange={onChange} className={className}>
      <HeadlessRadioGroup.Label
        className={
          type === 'color-swatch' ? 'sr-only' : 'text-base font-semibold leading-6 text-slate-900 dark:text-white'
        }
      >
        {label}
      </HeadlessRadioGroup.Label>

      <div className={classNames('mt-2', type === 'color-swatch' ? 'flex items-center space-x-3' : 'space-y-4')}>
        {options.map((option) => (
          <HeadlessRadioGroup.Option
            key={option.name}
            value={option.value}
            disabled={option.disabled}
            className={({ active, checked }) => {
              if (type === 'color-swatch') {
                return classNames(
                  active && checked ? 'ring ring-offset-1' : '',
                  !active && checked ? 'ring-2' : '',
                  'relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none',
                )
              }
              return classNames(
                checked ? 'border-indigo-600 ring-2 ring-indigo-600' : 'border-gray-300',
                'relative flex cursor-pointer rounded-lg border bg-white p-4 shadow-sm focus:outline-none',
              )
            }}
          >
            {({ checked, active }) => (
              <>
                {type === 'color-swatch' ? (
                  <>
                    <HeadlessRadioGroup.Label as="span" className="sr-only">
                      {option.name}
                    </HeadlessRadioGroup.Label>
                    <span
                      aria-hidden="true"
                      className={classNames(
                        option.bgColor || 'bg-gray-200',
                        'h-8 w-8 rounded-full border border-black border-opacity-10',
                      )}
                    />
                  </>
                ) : (
                  <>
                    {/* List Implementation (can be expanded later if needed) */}
                    <span className="flex flex-1">
                      <span className="flex flex-col">
                        <HeadlessRadioGroup.Label as="span" className="block text-sm font-medium text-gray-900">
                          {option.name}
                        </HeadlessRadioGroup.Label>
                      </span>
                    </span>
                    <span
                      className={classNames(
                        checked ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300',
                        'mt-0.5 h-4 w-4 shrink-0 rounded-full border flex items-center justify-center',
                      )}
                      aria-hidden="true"
                    >
                      <span className="rounded-full bg-white w-1.5 h-1.5" />
                    </span>
                  </>
                )}
              </>
            )}
          </HeadlessRadioGroup.Option>
        ))}
      </div>
    </HeadlessRadioGroup>
  )
}
