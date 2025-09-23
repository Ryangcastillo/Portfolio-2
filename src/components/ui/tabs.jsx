import React, { useState, useRef, useEffect } from 'react'

export const Tabs = ({
  children,
  defaultValue,
  value: controlledValue,
  onValueChange,
  className = '',
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue || '')
  const isControlled = controlledValue !== undefined
  const activeTab = isControlled ? controlledValue : internalValue

  const handleValueChange = (newValue) => {
    if (!isControlled) {
      setInternalValue(newValue)
    }
    onValueChange?.(newValue)
  }

  return (
    <div className={className} {...props}>
      {React.Children.map(children, child => {
        if (child.type === TabsList) {
          return React.cloneElement(child, { activeTab, setActiveTab: handleValueChange })
        }
        if (child.type === TabsContent) {
          return React.cloneElement(child, { activeTab })
        }
        return child
      })}
    </div>
  )
}

export const TabsList = ({
  children,
  activeTab,
  setActiveTab,
  className = '',
  ...props
}) => {
  const listRef = useRef(null)

  useEffect(() => {
    const activeTrigger = listRef.current?.querySelector('[data-state="active"]')
    if (activeTrigger) {
      activeTrigger.focus()
    }
  }, [activeTab])

  return (
    <div
      ref={listRef}
      className={`inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground ${className}`}
      role="tablist"
      aria-label="Tabs"
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (child.type === TabsTrigger) {
          return React.cloneElement(child, {
            activeTab,
            setActiveTab,
          })
        }
        return child
      })}
    </div>
  )
}

export const TabsTrigger = ({
  children,
  value,
  activeTab,
  setActiveTab,
  className = '',
  disabled = false,
  ...props
}) => {
  const isActive = activeTab === value

  const handleClick = () => {
    if (!disabled) {
      setActiveTab(value)
    }
  }

  const handleKeyDown = (event) => {
    if (disabled) return

    const triggers = Array.from(event.currentTarget.parentElement?.children || [])
    const currentIndex = triggers.indexOf(event.currentTarget)

    let targetIndex

    if (event.key === 'ArrowLeft') {
      targetIndex = currentIndex > 0 ? currentIndex - 1 : triggers.length - 1
    } else if (event.key === 'ArrowRight') {
      targetIndex = currentIndex < triggers.length - 1 ? currentIndex + 1 : 0
    } else if (event.key === 'Home') {
      targetIndex = 0
    } else if (event.key === 'End') {
      targetIndex = triggers.length - 1
    }

    if (targetIndex !== undefined) {
      event.preventDefault()
      triggers[targetIndex]?.focus()
      triggers[targetIndex]?.click()
    }
  }

  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-w-[44px] ${
        isActive
          ? 'bg-background text-foreground shadow-sm data-[state=active]'
          : 'hover:bg-background/50'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="tab"
      aria-selected={isActive}
      aria-controls={`tabpanel-${value}`}
      id={`tab-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      data-state={isActive ? 'active' : 'inactive'}
      {...props}
    >
      {children}
    </button>
  )
}

export const TabsContent = ({
  children,
  value,
  activeTab,
  className = '',
  ...props
}) => {
  const isActive = activeTab === value

  if (!isActive) return null

  return (
    <div
      className={`mt-4 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-fade-in ${className}`}
      role="tabpanel"
      aria-labelledby={`tab-${value}`}
      id={`tabpanel-${value}`}
      tabIndex={0}
      {...props}
    >
      {children}
    </div>
  )
}