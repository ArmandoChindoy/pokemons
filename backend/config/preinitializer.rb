# This file is loaded before bundler/setup
# Fix for logger compatibility with Ruby 2.7.8
require 'logger'

# Pre-define the Logger constant that ActiveSupport expects
module ActiveSupport
  module LoggerThreadSafeLevel
    Logger = ::Logger unless const_defined?(:Logger)
  end
end

