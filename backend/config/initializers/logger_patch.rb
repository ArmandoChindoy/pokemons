# Patch to fix logger compatibility issue
# This needs to be loaded before ActiveSupport::LoggerThreadSafeLevel

unless defined?(Logger)
  # Define Logger as an alias to the standard library Logger
  require 'logger'
end

# Monkey patch ActiveSupport::LoggerThreadSafeLevel if needed
module ActiveSupport
  module LoggerThreadSafeLevel
    unless const_defined?(:Logger)
      Logger = ::Logger
    end
  end
end

